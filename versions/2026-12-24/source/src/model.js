// Data model carried over unchanged from the 2026-12-23 prototype (no UI in this file).
const D = window.DATA;
export const ALL = D.all;
export const S = { q: "", region: "All", per: 10, page: 1, day: 0, service: "All", half: false, sort: { k: null, d: null }, shiftOv: {}, fteSaved: {}, storeSet: { 2: { perFte: "150", norm: "1.2" } }, dp: {}, fp: {},
  app: { prot: String(D.account.protect), th: D.thresholds.map(t => String(t[1])), thp: D.thresholds.map(t => t[3]), shw: D.thresholds.map(t => t[5]), touched: false } };

  // ---------- model helpers ----------
  const DAYF = [1, .96, 1.04, .93, 1.08, 1.15, .82, .98]; // today + 7 days ahead; the FTE drawer plans the first 7
  const HOURS = ["08:00–09:00", "09:00–10:00", "10:00–11:00", "11:00–12:00", "12:00–13:00", "13:00–14:00"];
  const SHAPE = [1.05, .95, .8, .95, .95, 1.1];
  const SHIFTS = [{ n: "Shift A", r: "08:00 – 12:00", ch: "08:00–12:00", from: 0, to: 4 }, { n: "Shift B", r: "12:00 – 16:00", ch: "12:00–16:00", from: 4, to: 8 }];
  const IN_W = { "Same day": .6, "Fast delivery": .25, "Next day": .15 };
  const MK_W = { Wolt: .6, Bolt: .2, Glovo: .2 };
  const PERIODS = ["Today, 26 Nov", "Tomorrow, Fri 27 Nov", ...D.days.slice(2), "Thu 3 Dec"];
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const signed = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n);
  const DEL_MAX = 100, REASONS = ["Staff shortage", "Equipment issue", "Weather", "Special event / promotion", "Store works / closure", "Other"];
  const range = r => r.replace("–", " – ");
  const codeOf = s => "S" + String(s.id + 1).padStart(3, "0");
  const sum = (a, k) => a.reduce((x, y) => x + (y[k] || 0), 0);
  const total = o => Object.values(o).reduce((a, b) => a + b, 0);
  const snap = v => Math.round(v * 2) / 2;
  const f1 = v => v === 0 ? "0" : Number(v).toFixed(1);

  // Marketplace rule: ONE own-channel protection threshold per account (default 20%). A time slot is Closed for marketplaces
  // when its capacity use is above 100% minus the threshold (above 80% for 20%), even if it is not full. Closed stores are Closed in every slot.
  const prot = () => +S.app.prot;
  const mkLimit = () => 100 - prot();
  const useOf = s => s.used ?? s.cap - s.av, slotClosed = s => !s.cap || useOf(s) / s.cap * 100 > mkLimit();
  // All stores: N = number of the store's own slots (Delivery, today) whose use is above 100% - threshold, so the badge and the store page agree.
  // The Figma fixtures get slot capacities/use chosen so that the rule gives the counts shown in Figma (FIXN, 6 slots per day).
  const slotCache = {};
  const baseSlots = st => { const k = [st.id, st.cap, st.used, st.forecast, st.vs].join("|"); return slotCache[k] || (slotCache[k] = reconcile(st.id, st.id === 2 ? D.timisoara.slots.map(s => Object.assign({}, s, { res: s.cap - s.com - s.av })) : genSlots(st, 0, false, D.rng(D.hash(st.id + "|0|All"))), si => { const o = S.shiftOv[st.id + ":" + si]; return o !== undefined ? o : baseShiftFte(st.id, si); })); };
  const closedN = st => {
    if (!st.cap) return "all";
    const sl = baseSlots(st), n = sl.filter(slotClosed).length; return n === sl.length ? "all" : n;
  };
  const tightest = st => Math.max(0, ...baseSlots(st).filter(x => x.cap).map(x => pct(x.cap - x.av, x.cap)));
  // Stores that do not work with marketplaces.
const NOMK = [2, 6, 8];
const thClosedAt = (s, th) => !s.cap || (s.cap - s.av) / s.cap * 100 > 100 - th;
  function thImpact(from, to) {
    let n = 0, m = 0;
    Object.values(ALL).forEach(st => { if (!st.cap) return; const sl = baseSlots(st), a = sl.filter(x => thClosedAt(x, from)).length, b = sl.filter(x => thClosedAt(x, to)).length; if (a !== b) { n += Math.abs(b - a); m++; } });
    return { n, m, close: to > from };
  }
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const impactText = im => im.close ? `Would close ${plural(im.n, "more slot")} in ${plural(im.m, "store")}` : `Would reopen ${plural(im.n, "slot")} in ${plural(im.m, "store")}`;
const slowPrep = () => +S.app.th[2];
const TYPE_IDX = { closed: 0, fte: 1, prod: 2, prepup: 3, fill: 4, fc: 5, idle: 6 };
const activeAlerts = () => D.alerts.filter(a => (!S.app.touched || TYPE_IDX[a.type] === undefined || S.app.shw[TYPE_IDX[a.type]]));
const sName = a => a.s.split(" · ")[0];
  function alloc(tot, weights) {
    const sw = weights.reduce((a, b) => a + b, 0), raw = weights.map(w => w / sw * tot), base = raw.map(Math.floor); let rem = tot - base.reduce((a, b) => a + b, 0);
    raw.map((x, i) => [x - base[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rem > 0) { base[i]++; rem--; } });
    return base;
  }
  function distribute(tot, weights, R) {
    const keys = Object.keys(weights), w = keys.map(k => weights[k] * (.8 + R() * .4)), base = alloc(tot, w);
    const out = {}; keys.forEach((k, i) => { if (base[i] > 0) out[k] = base[i]; }); return out;
  }
  // Internal delivery types are mutually exclusive per slot: Fast delivery = morning slot (starts before 12:00), Same day = afternoon slot,
  // Next day = any slot on tomorrow or later days.
  const internalType = (s, day) => day > 0 ? "Next day" : parseInt(s.r, 10) < 12 ? "Fast delivery" : "Same day";
  function breakdown(s, collect, R, day) {
    if (collect) { s.internal = s.com ? { Collect: s.com } : {}; s.market = {}; return; }
    const it = Math.round(s.com * (.5 + R() * .2));
    s.internal = it > 0 ? { [internalType(s, day)]: it } : {}; s.market = distribute(s.com - it, MK_W, R);
  }
  const FIXN = { 3: 5, 4: 4, 5: 3, 6: 0, 7: 3, 8: 0, 9: 2 }; // closed slots per Figma fixture (All stores badge)
  const ORIG = {};
  function genSlotsRaw(st, day, collect, R) {
    st = ORIG[st.id] || st;
    const f = collect ? .3 : 1, df = DAYF[day];
    if (!st.cap) { const drawn = day === 0 && !collect && { "Calea Floreasca 133": [72, 68, 66, 70, 72, 72], "Șos. Colentina 410": [62, 58, 54, 56, 60, 60] }[st.name]; const fcs = drawn || alloc(Math.round(st.forecast * f * df), SHAPE); return HOURS.map((r, i) => ({ r, cap: 0, com: 0, res: 0, av: 0, fc: fcs[i] })); }
    const u = st.used / st.cap;
    return HOURS.map((r, i) => {
      const cap = Math.max(20, Math.round(st.cap * .85 * f * SHAPE[i] / 5.8 / 20) * 20);
      const util = Math.min(1, Math.max(.15, u * df * (collect ? .6 : 1) + (R() - .5) * .24)), res = Math.round(cap * .08);
      const com = Math.min(cap - res, Math.round(cap * util)), av = cap - com - res;
      return { r, cap, com, res, av, fc: Math.max(0, Math.round(cap * (1 + (st.vs || 0) / 100) * (.97 + R() * .06))) };
    }).map((s, _, all) => {
      if (FIXN[st.id] === undefined || day !== 0 || collect || all.forced) return s;
      all.forced = true; const n = FIXN[st.id];
      const order = all.map((x, j) => [j, (x.com + x.res) / x.cap]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
      all.forEach((x, j) => {
        const rank = order.indexOf(j), mx = Math.floor(x.cap * .8);
        if (rank < n) { const need = Math.min(x.cap, mx + 1 + Math.round(x.cap * .02 * (n - rank))); x.com = Math.min(x.cap - x.res, need - x.res); }
        else if (x.com + x.res > (st.id === 9 ? Math.floor(x.cap * .7) : mx)) x.com = Math.max(0, (st.id === 9 ? Math.floor(x.cap * .7) : mx) - x.res);
        x.av = x.cap - x.com - x.res;
      });
      return s;
    }).map((s, _, all) => {
      // Keep the All stores counts coherent: stores at or below 80% use have no closed slot at the default 20% threshold,
      // stores above 80% have at least one (their busiest slot).
      if (FIXN[st.id] !== undefined && day === 0 && !collect) return s;
      const hot = pct(st.used, st.cap) > 80;
      if (!hot) { const mx = Math.floor(s.cap * .8); if (s.com + s.res > mx) { s.com = Math.max(0, mx - s.res); s.av = s.cap - s.com - s.res; } }
      return s;
    }).map((s, i, all) => {
      if (pct(st.used, st.cap) > 80 && FIXN[st.id] === undefined && day === 0 && !collect && i === all.reduce((b, x, j) => x.cap > all[b].cap ? j : b, 0) && !all.some(x => (x.cap - x.av) / x.cap * 100 > 80)) {
        const need = Math.floor(s.cap * .8) + 1; s.com = Math.min(s.cap - s.res, need - s.res); s.av = s.cap - s.com - s.res;
      }
      return s;
    });
  }
  // Consistency rule: a store can only be Open at a threshold if its use is within the limit, so its busiest slot is never
  // below the store's own use (store use <= tightest slot use). Raise the busiest slot when the generator left it lower.
  function genSlots(st, day, collect, R) {
    st = ORIG[st.id] || st;
    const out = genSlotsRaw(st, day, collect, R);
    if (day === 0 && !collect && st.cap) {
      const su = st.used / st.cap, useOf = x => (x.cap - x.av) / x.cap;
      const cand = out.filter(x => x.cap > 0); const top = cand.reduce((b, x) => useOf(x) > useOf(b) ? x : b, cand[0]);
      if (top && useOf(top) < su) { const need = Math.min(top.cap, Math.ceil(su * top.cap)); top.com = Math.max(top.com, need - top.res); top.av = top.cap - top.com - top.res; }
    }
    return out;
  }
  // Slot capacities of each shift sum to the drawer's est. capacity (shift FTE x per-FTE); use % per slot is preserved.
  function reconcile(id, slots, fteOf, keepBase) {
    SHIFTS.forEach((g, si) => {
      if (keepBase && fteOf(si) === baseShiftFte(id, si)) return; // Figma slot values stay as designed until pickers change
      const part = slots.slice(g.from, g.to), cur = sum(part, "cap"), target = Math.round(fteOf(si) * perFte(id));
      if (!cur || cur === target) return;
      let left = target;
      part.forEach((s, j) => {
        const last = j === part.length - 1, cap = last ? left : Math.min(left, Math.round(s.cap * target / cur / 10) * 10);
        left -= cap; const k = cap / s.cap;
        const rd = k < 1 ? Math.ceil : Math.floor; /* lower capacity never lowers the use share, higher never raises it */ s.com = Math.min(cap, rd(s.com * k - 1e-9)); s.res = Math.min(cap - s.com, rd(s.res * k - 1e-9)); s.av = cap - s.com - s.res; s.cap = cap;
        s.fc = Math.round(s.fc * k); s.internal = undefined; s.market = undefined;
      });
    });
    return slots;
  }
  // Orders vs target: same format as on the account page (percent vs target + change); the two numbers go in the hover text
  const ordCard = (ek, tk) => { const p = Math.round((ek / tk - 1) * 100), h = D.hash("ord" + ek + "|" + tk); return ["Orders vs target", signed(p) + "%", (h % 2 ? "+" : "−") + (1 + h % 3) + "%", 1, `${ek} orders of ${tk} target`]; };
  // Scale slot values so their sums equal the targets; the last slot takes the rounding remainder
  function fitTotals(slots, T) {
    ["cap", "fc", "com"].forEach(k => {
      const tot = sum(slots, k) || 1; let left = T[k];
      slots.forEach((s, i) => { const v = i === slots.length - 1 ? left : Math.round(s[k] * T[k] / tot); s[k] = v; left -= v; });
    });
    slots.forEach(s => { s.com = Math.min(s.com, s.cap); s.res = 0; s.av = s.cap - s.com; s.internal = undefined; s.market = undefined; });
  }
  // Figma 1716:5699: Bd. Timișoara 26 with 20 half-hour slots (c = capacity, m = committed, a = available, f = fulfilment capacity)
  const HALF = [[45,33,7,48,40],[45,32,8,48,40],[40,29,6,43,35],[40,29,6,43,35],[30,21,9,32,30],[30,21,9,32,30],[35,26,7,42,33],[35,26,6,42,32],[40,36,4,29,40],[40,36,4,29,40],[50,30,10,42,40],[50,30,10,42,40],[40,26,9,35,35],[40,26,9,35,35],[35,22,8,31,30],[35,22,8,31,30]]
    .map((a, i) => { const t = 480 + i * 30, hm = x => String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0"); return { r: hm(t) + "–" + hm(t + 30), c: a[0], m: a[1], a: a[2], fc: a[3], f: a[4] }; });
  function buildModel(id, svc) {
    // A store page knows two services only: Delivery ("All") and Collect
    const service = svc || (S.service === "Collect" ? "Collect" : "All");
    const st = ALL[id], day = S.day, collect = service === "Collect";
    const fixture = id === 2 && day === 0 && !collect;
    const R = D.rng(D.hash(id + "|" + day + "|" + service));
    const half = fixture && S.half, slots = collect && id === 2 && day === 0 ? D.timisoara.collect.map(s => Object.assign({}, s, { res: 0 })) : half ? HALF.map(h => ({ r: h.r, cap: h.c, com: h.m, av: h.a, fc: h.fc, res: h.c - h.m - h.a })) : fixture ? D.timisoara.slots.map(s => Object.assign({}, s, { res: s.cap - s.com - s.av })) : genSlots(st, day, collect, R);
    if (!collect && st.cap && !half) reconcile(id, slots, si => shiftToday(id, si), fixture);
    const LIM = fixture && !half ? [80, 70, 60, 65, 80, 80, 70, 60] : fixture && half ? HALF.map(h => h.f) : null, ek = (collect ? "c" : "") + id + ":";
    // Fulfilment capacity (cap) is the basis of every figure; an override changes it (0 closes the slot)
    slots.forEach((s, i) => {
      s.max = DEL_MAX;
      const raw = String(S.fp[ek + i] ?? "").trim(); if (!s.cap || raw === "" || isNaN(+raw)) return;
      const v = Math.min(DEL_MAX, Math.max(0, Math.floor(+raw)));
      if (v === 0) Object.assign(s, { cap: 0, com: 0, res: 0, av: 0, locked: true, internal: undefined, market: undefined });
      else if (v !== s.cap) { s.cap = v; s.com = Math.min(s.com, v); s.res = Math.min(s.res, v - s.com); s.av = v - s.com - s.res; s.internal = undefined; s.market = undefined; }
    });
    // Delivery limit: never above fulfilment capacity; default ~90% of it (rounded down to 5), not below used orders (rounded up to 5)
    slots.forEach((s, i) => {
      const used = s.com, up5 = x => Math.ceil(x / 5) * 5, lo = x => Math.floor(x / 5) * 5, lo5 = LIM ? LIM[i] : Math.max(lo(s.cap * .9), up5(used));
      const dr = String(S.dp[ek + i] ?? "").trim(), ov = dr !== "" && !isNaN(+dr) ? Math.max(0, Math.floor(+dr)) : null;
      s.used = used; s.lim = collect ? s.cap : s.cap ? Math.min(s.cap, ov !== null ? ov : lo5) : 0; s.av = Math.max(0, s.lim - used);
    });
    slots.forEach(s => { if (!s.internal) breakdown(s, collect, R, day); });
    const capT = sum(slots, "cap"), fcT = sum(slots, "fc"), comT = sum(slots, "com"), closed = !st.cap, util = pct(comT, capT);
    const kr = D.rng(D.hash(id + "k" + day + service)), d = () => 1 + Math.floor(kr() * 3);
    let kpis, raw = null;
    if (id === 2 && day === 0) raw = { pick: collect ? 18 : 46, items: collect ? 142 : 388, prep: 1.9, ord: collect ? [215, fcT] : [438, 490] };
    if (id === 2 && day === 0) kpis = [["Picks per hour", collect ? "18" : "46", "+3", 1], ["Items to prepare", collect ? "142" : "388", "+6%", 4], ["Prep time, min/item", "1.9", "+0.1", 1], ["Capacity use", util + "%", "+2%", 4], ["Forecast vs capacity", signed(Math.round((fcT / capT - 1) * 100)) + "%", "+1%", 1], Object.assign(collect ? ordCard(215, fcT) : ordCard(438, 490), { 2: "\u22123%" })];
    else if (closed) kpis = [["Picks per hour", "—", "", 1], ["Items to prepare", "—", "", 1], ["Prep time, min/item", "—", "", 1], ["Capacity use", "—", "", 1], ["Forecast vs capacity", "—", "", 1], ["Orders vs target", "—", "", 1]];
    else {
      const pick = Math.max(1, Math.round(st.fte * 1.55 * (collect ? .4 : 1))), vsF = capT ? Math.round((fcT / capT - 1) * 100) : 0, [ek, tk] = ordersOf(st, fcT);
      raw = { pick: 36 + (D.hash(id) % 15), items: Math.round(comT * 1.11), prep: st.prep, ord: [ek, tk] };
      kpis = [["Picks per hour", String(36 + (D.hash(id) % 15)), "+" + d(), 1], ["Items to prepare", String(Math.round(comT * 1.11)), "+" + d() + "%", 1], ["Prep time, min/item", st.prep.toFixed(1), "+0." + d(), 1],
        ["Capacity use", util + "%", "+" + d() + "%", 1], ["Forecast vs capacity", signed(vsF) + "%", "+" + d() + "%", 1], ordCard(ek, tk)];
    }
    kpis = [3, 4, 0, 1, 2, 5].map(i => kpis[i]); // Capacity use, Forecast over capacity, then the rest
    return { id, st, slots, fixture, closed, collect, capT, fcT, comT, comPct: pct(comT, capT), kpis, raw };
  }

  // Store page summary (KPI cards and chart): Delivery and Collect together. The changes shown are the Delivery ones.
  function storeSummary(id) {
    const d = buildModel(id, "All"), col = buildModel(id, "Collect"), half = d.slots.length > HOURS.length;
    const hm = x => String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0");
    // half-hour view: each hourly Collect slot is split over its two halves
    const extra = half ? col.slots.flatMap(s => { const t = parseInt(s.r, 10) * 60; return [0, 1].map(h => ({ r: hm(t + h * 30) + "–" + hm(t + h * 30 + 30), cap: h ? Math.floor(s.cap / 2) : Math.ceil(s.cap / 2), fc: h ? Math.floor(s.fc / 2) : Math.ceil(s.fc / 2), com: h ? Math.floor(s.com / 2) : Math.ceil(s.com / 2) })); }) : col.slots;
    const by = Object.fromEntries(extra.map(s => [s.r, s]));
    const slots = d.slots.map(s => { const x = by[s.r] || { cap: 0, fc: 0, com: 0 }; return { r: s.r, cap: s.cap + x.cap, fc: s.fc + x.fc, com: s.com + x.com }; });
    const capT = d.capT + col.capT, fcT = d.fcT + col.fcT, comT = d.comT + col.comT;
    let kpis = d.kpis;
    if (d.raw && col.raw) {
      const a = d.raw, b = col.raw, items = a.items + b.items, hours = a.items / a.pick + b.items / b.pick;
      const val = {
        "Capacity use": pct(comT, capT) + "%", "Forecast vs capacity": signed(capT ? Math.round((fcT / capT - 1) * 100) : 0) + "%",
        "Picks per hour": String(hours ? Math.round(items / hours) : a.pick), "Items to prepare": String(items),
        "Prep time, min/item": (items ? (a.prep * a.items + b.prep * b.items) / items : a.prep).toFixed(1)
      };
      kpis = d.kpis.map(k => k[0] === "Orders vs target" ? Object.assign(ordCard(a.ord[0] + b.ord[0], a.ord[1] + b.ord[1]), { 2: k[2] }) : [k[0], val[k[0]], ...k.slice(2)]);
    }
    return { slots, capT, fcT, comT, comPct: pct(comT, capT), kpis };
  }
  // One per-store notification list: overview cards, both drawers and the store page all read D.alerts through this.
  function storeAlerts(m) {
    const list = activeAlerts().filter(a => sName(a) === m.st.name);
    return { count: list.length, list };
  }
  const SVC_F = { "Fast delivery": .15, "Same day": .45, "Next day": .25, Collect: .3 };
  function rowView(s) {
    const f = SVC_F[S.service] || 1, df = DAYF[S.day];
    if (!s.cap) return Object.assign({}, s, { forecast: Math.round(s.forecast * f * df) });
    if (f === 1 && df === 1) return s;
    const cap = Math.max(10, Math.round(s.cap * f / 10) * 10), used = Math.min(cap, Math.round(s.used * f * df)), forecast = Math.round(s.forecast * f * df);
    return Object.assign({}, s, { cap, used, forecast, vs: Math.round((forecast / cap - 1) * 100) });
  }
  const matches = s => { const q = S.q.trim().toLowerCase(); return !q || s.name.toLowerCase().includes(q) || codeOf(s).toLowerCase() === q; };

  // ---------- shift FTE (edited per shift only; one value per shift per day, steps of 0.5, no maximum) ----------
  const perFte = id => +((S.storeSet[id] || {}).perFte) || D.account.perFte;
  const baseShiftFte = (id, sh) => id === 2 ? D.timisoara.shiftFte[sh] : ALL[id].cap ? Math.round(ALL[id].fte) / 2 : 0;
  function shiftWeek(id, sh) {
    const key = id + ":" + sh;
    if (S.fteSaved[key]) return S.fteSaved[key];
    if (id === 2) { const w = D.timisoara.week[sh]; return w.fte.map((v, i) => ({ fte: v, fc: w.fc[i] })); }
    const st = ALL[id], b = baseShiftFte(id, sh);
    return DAYF.slice(0, 7).map(f => ({ fte: st.cap ? snap(b * f) : 0, fc: Math.round(st.forecast / 2 * f) }));
  }
  const shiftToday = (id, sh) => {
    if (S.day > 0) return shiftWeek(id, sh)[Math.min(S.day, 6)].fte;
    const ov = S.shiftOv[id + ":" + sh]; return ov !== undefined ? ov : baseShiftFte(id, sh);
  };
  // Store list totals = sum of the reconciled slot capacities (today, Delivery); the generator keeps using the original figures as its input.
  Object.values(ALL).forEach(st => {
    if (!st.cap) return;
    const sl = baseSlots(st), cap = sum(sl, "cap"), used = sum(sl, "com") + sum(sl, "res"), forecast = sum(sl, "fc");
    ORIG[st.id] = { id: st.id, cap: st.cap, used: st.used, forecast: st.forecast, vs: st.vs };
    Object.assign(st, { cap, used, forecast, vs: Math.round((forecast / cap - 1) * 100) });
  });
  // All stores figures as in Figma 296:8416 (committed orders / fulfilment capacity / forecast); the generator above only fills the other views
  [[2, 445, 630, 604], [3, 690, 760, 980], [4, 690, 700, 833], [5, 700, 720, 857], [6, 210, 640, 563], [7, 470, 520, 561], [8, 90, 300, 210], [9, 510, 600, 558]].forEach(([id, used, cap, forecast]) => {
    const st = ALL[id]; if (st && st.cap) Object.assign(st, { used, cap, forecast, vs: Math.round((forecast / cap - 1) * 100) });
  });
  const LISTU = 82, LISTV = 12; // account-level KPIs as in Figma (Capacity use 82%, Forecast vs capacity +12%)
  const validFte = v => { v = String(v).trim().replace(",", "."); if (v === "" || isNaN(+v) || +v < 0 || +v > 30) return false; return Math.abs(+v * 2 - Math.round(+v * 2)) < 1e-9; };

  // Sorting (All stores): one active column; asc -> desc -> none. Rows without a value ('—', 'No capacity') are always last, ties by store name.
  // Orders so far today / target (target = the forecast shown for the store).
  const ordersOf = (s, fc) => s.ord && fc === undefined ? s.ord : s.cap ? [Math.round((fc === undefined ? s.forecast : fc) * s.share), fc === undefined ? s.forecast : fc] : null;
  const earnNum = e => e == null ? null : e;
  const SORT_KEY = {
    mk: v => { if (NOMK.includes(v.id)) return -1; const n = closedN(ALL[v.id]); return n === "all" ? 99 : n; },
    fte: v => v.fte,
    use: v => v.cap ? pct(v.used, v.cap) : null,
    fc: v => v.forecast,
    prep: v => v.prep ? v.prep : null,
    earn: v => { const o = ordersOf(v); return o ? o[0] : null; }
  };
  const sortRows = rows => {
    const k = S.sort.k, d = S.sort.d; if (!k || !d) return rows;
    if (k === "name") return rows.map((v, i) => [v, i]).sort((a, b) => (a[0].name.localeCompare(b[0].name, undefined, { numeric: true, sensitivity: "base" })) * (d === "asc" ? 1 : -1) || a[1] - b[1]).map(x => x[0]);
    const f = SORT_KEY[k], dir = d === "asc" ? 1 : -1;
    return rows.map((v, i) => [v, f(v), i]).sort((a, b) => {
      if ((a[1] === null) !== (b[1] === null)) return a[1] === null ? 1 : -1;
      if (a[1] !== b[1] && a[1] !== null) return (a[1] - b[1]) * dir;
      return a[0].name.localeCompare(b[0].name) || a[2] - b[2];
    }).map(x => x[0]);
  };
  function pageItems(cur, n) {
    if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1);
    if (cur <= 4) return [1, 2, 3, 4, 5, "…", n];
    if (cur >= n - 3) return [1, "…", n - 4, n - 3, n - 2, n - 1, n];
    return [1, "…", cur - 1, cur, cur + 1, "…", n];
  }

export { D, DAYF, HOURS, SHIFTS, PERIODS, REASONS, DEL_MAX, NOMK, pct, signed, range, codeOf, sum, total, plural, ordersOf, sortRows, pageItems, buildModel, rowView, matches, storeSummary, closedN, mkLimit, slotClosed, activeAlerts, sName, thImpact, impactText, slowPrep, tightest };

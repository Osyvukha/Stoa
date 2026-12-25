// Data model carried over unchanged from the 2026-12-23 prototype (no UI in this file).
const D = window.DATA;
export const ALL = D.all;
// A slot booked beyond its capacity is its own notification type
D.thresholds.push(["Over capacity", 0, "orders", "High", "Notify when a slot is booked over capacity by more than (orders)", true]);
D.alertTypes.splice(1, 0, ["over", "Over capacity"]);
export const S = { q: "", region: "All", status: "All", per: 10, page: 1, day: 0, service: "All", half: false, sort: { k: null, d: null }, shiftOv: {}, fteSaved: {}, storeSet: { 2: { perFte: "150" } }, hist: {}, dp: {}, fp: {},
  app: { prot: String(D.account.protect), th: D.thresholds.map(t => String(t[1])), thp: D.thresholds.map(t => t[3]), shw: D.thresholds.map(t => t[5]), touched: false } };

  // ---------- model helpers ----------
  const DAYF = [1, .96, 1.04, .93, 1.08, 1.15, .82, .98]; // today + 7 days ahead; the FTE drawer plans the first 7
  const HOURS = ["08:00–09:00", "09:00–10:00", "10:00–11:00", "11:00–12:00", "12:00–13:00", "13:00–14:00"];
  const SHAPE = [1.05, .95, .8, .95, .95, 1.1];
  const SHIFTS = [{ n: "Shift A", r: "08:00 – 12:00", ch: "08:00–12:00", from: 0, to: 4 }, { n: "Shift B", r: "12:00 – 16:00", ch: "12:00–16:00", from: 4, to: 8 }];
  const IN_W = { "Same day": .6, "Fast delivery": .25, "Next day": .15 };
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
  const hourSlot = (slots, range) => {
    const exact = slots.find(y => y.r === range); if (exact || !range) return exact;
    const [from, to] = range.split("–"), part = slots.filter(y => y.r.split("–")[0] >= from && y.r.split("–")[1] <= to);
    return part.length ? { r: range, cap: part.reduce((a, y) => a + y.cap, 0), com: part.reduce((a, y) => a + y.com, 0), fc: part.reduce((a, y) => a + y.fc, 0) } : undefined;
  };
  const mkLimit = id => { const own = S.storeSet[id]?.lim; return own === undefined || own === "" ? 100 - prot() : +own; }; // a store can set its own threshold
  const useOf = s => s.used ?? s.cap - s.av, slotClosed = (s, id) => !s.cap || useOf(s) / s.cap * 100 > mkLimit(id);
  // Capacity edits belong to one date
  const editKey = (collect, id, i) => S.day + "|" + (collect ? "c" : "") + id + ":" + i;
  // Delivery capacity of a slot: the most its fulfilment capacity can be raised to (sample rule)
  const maxCap = base => base <= DEL_MAX ? DEL_MAX : Math.ceil(base * 1.1 / 50) * 50;
  // All stores: N = number of the store's own slots (Delivery, today) whose use is above 100% - threshold, so the badge and the store page agree.
  // The Figma fixtures get slot capacities/use chosen so that the rule gives the counts shown in Figma (FIXN, 6 slots per day).
  const slotCache = {};
  const baseSlots = st => { const k = [st.id, st.cap, st.used, st.forecast, st.vs].join("|"); return slotCache[k] || (slotCache[k] = reconcile(st.id, st.id === 2 ? D.timisoara.slots.map(s => Object.assign({}, s, { res: s.cap - s.com - s.av })) : genSlots(st, 0, false, D.rng(D.hash(st.id + "|0|All"))), si => { const o = S.shiftOv[st.id + ":" + si]; return o !== undefined ? o : baseShiftFte(st.id, si); })); };
  // The badge counts the very slots the store page shows, so the two always agree
  const closedSlots = st => buildModel(st.id, "All").slots.filter(s => slotClosed(s, st.id));
  const closedN = st => {
    if (!st.cap) return "all";
    const n = closedSlots(st).length; return n === buildModel(st.id, "All").slots.length ? "all" : n;
  };
  const tightest = st => Math.max(0, ...baseSlots(st).filter(x => x.cap).map(x => pct(x.cap - x.av, x.cap)));
  // Stores that do not work with marketplaces.
const NOMK = [2, 6, 8];
const vsText = (fc, cap) => fc === cap ? "At capacity" : `${Math.round(Math.abs(fc - cap) / cap * 100) || "<1"}% ${fc > cap ? "over" : "under"} capacity`;
const thClosedAt = (s, th) => !s.cap || useOf(s) / s.cap * 100 > 100 - th;
  // One store: how many of its slots change when its closing threshold moves (values are "close above N% full")
  const storeImpact = (id, from, to) => { const n = lim => buildModel(id, "All").slots.filter(x => !x.cap || useOf(x) / x.cap * 100 > lim).length, d = n(to) - n(from); return d ? `Would ${d > 0 ? "close" : "reopen"} ${Math.abs(d)} ${d > 0 ? "more " : ""}${Math.abs(d) === 1 ? "slot" : "slots"} in this store` : "No slots change in this store"; };
  function thImpact(from, to, includeOwn) {
    let n = 0, m = 0;
    Object.values(ALL).forEach(st => { const own = S.storeSet[st.id]?.lim; if (!st.cap || (own !== undefined && !includeOwn)) return; const f0 = own !== undefined ? 100 - +own : from; const sl = buildModel(st.id, "All").slots, a = sl.filter(x => thClosedAt(x, f0)).length, b = sl.filter(x => thClosedAt(x, to)).length; if (a !== b) { n += Math.abs(b - a); m++; } });
    return { n, m, close: to > from };
  }
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const impactText = im => im.close ? `Would close ${plural(im.n, "more slot")} in ${plural(im.m, "store")}` : `Would reopen ${plural(im.n, "slot")} in ${plural(im.m, "store")}`;
const slowPrep = () => +S.app.th[2];
const TYPE_IDX = { closed: 0, fte: 1, prod: 2, prepup: 3, fill: 4, fc: 5, idle: 6, tomorrow: 7, over: 8 };
const PRIO = { High: "high", Medium: "med", Low: "low" }, RANKP = { high: 0, med: 1, low: 2 };
const NOW = 12 * 60; /* time of the sample alerts */
const mins = t => { const [h, m] = String(t).split(":"); return h * 60 + +m; };
const PIPERA = { All: { cap: 760, fc: 980, com: 630, ord: 882 }, Collect: { cap: 220, fc: 283, com: 189, ord: 255 } }; /* together: the Figma figures */
const FILL = { 2: 25, 3: 34 }; /* sample data: how much faster than plan these stores are filling, % */
const overOf = m => m.capT ? Math.round((m.fcT / m.capT - 1) * 100) : 0;
const normOf = id => +(S.storeSet[id]?.norm ?? S.app.th[2]);
const storeKey = st => [st.name, st.sub].join(" · ");
const editedIds = () => [...new Set(Object.keys(S.fp).filter(k => k.startsWith(S.day + "|")).map(k => +k.split("|")[1].replace(/^c/, "").split(":")[0]))];
// Slots whose capacity was lowered below the orders already committed (Delivery and Collect)
function overAlerts() {
  return editedIds().flatMap(id => ["All", "Collect"].flatMap(svc => buildModel(id, svc).slots.map((x, i) => x.com - x.cap > +S.app.th[8]
    ? { p: "high", type: "over", c: "Over capacity", t: `Over capacity ${x.r}: ${plural(x.com - x.cap, "order")} over (${x.com} of ${x.cap})${svc === "Collect" ? " · Collect" : ""}`, s: storeKey(ALL[id]), id, slot: i, collect: svc === "Collect" } : null).filter(Boolean)));
}
// A sample event of a store whose capacity was edited is checked against the new figures: null once it is resolved
function recheck(a, st) {
  if (!editedIds().includes(st.id)) return a;
  const m = storeSummary(st.id), slot = r => hourSlot(buildModel(st.id, "All").slots, r), range = (a.t.match(/\d\d:\d\d–\d\d:\d\d/) || [])[0];
  if (a.type === "fte") return m.capT <= +S.app.th[1] ? a : null;
  if (a.type === "fc") {
    if (range) { const x = slot(range); if (!x || !x.cap) return a; const p = Math.round((x.fc / x.cap - 1) * 100); return p > +S.app.th[5] ? { ...a, t: `Orders forecast ${p}% over capacity ${range}` } : null; }
    if (!m.capT) return a;
    const p = overOf(m); return p > +S.app.th[5] ? { ...a, t: `Orders forecast ${p}% over capacity today` } : null;
  }
  if (a.type === "fill" && range) { const x = slot(range); if (!x || !x.cap || x.com > x.cap) return null; const p = Math.round(x.com / x.cap * 100); return p >= mkLimit(st.id) ? { ...a, t: a.t.replace(/\d+% full/, `${p}% full`) } : null; }
  return a;
}
// Today's sample events, filtered and worded by the saved thresholds
function liveAlerts() {
  const th = S.app.th, stores = Object.values(ALL).slice(0, 10), out = [], has = new Set();
  D.alerts.forEach(sample => {
    const st = stores.find(x => x.name === sName(sample));
    if (!st) return;
    has.add(sample.type + st.id);
    const a = recheck(sample, st);
    if (!a) return;
    if (a.type === "closed") { if (+a.t.match(/(\d+) h/)[1] > +th[0]) out.push({ ...a, t: a.t.replace(/max \d+ h/, `max ${th[0]} h`) }); }
    else if (a.type === "prod") { if (st.prep > normOf(st.id)) out.push({ ...a, t: a.t.replace(/norm [\d.,]+/, `norm ${normOf(st.id)}`) }); }
    else if (a.type === "prepup") { const [, x, y] = a.t.match(/([\d.]+) → ([\d.]+)/); if (Math.round((y - x) * 10) / 10 >= +th[3]) out.push(a); }
    else if (a.type === "fill") {
      // The percentage comes from the slot itself, so the alert always agrees with the table
      const range = (a.t.match(/\d\d:\d\d–\d\d:\d\d/) || [])[0], x = hourSlot(buildModel(st.id, "All").slots, range);
      if ((FILL[st.id] || 0) > +th[4] && x?.cap && x.com <= x.cap) { const p = Math.round(x.com / x.cap * 100); if (p >= mkLimit(st.id)) out.push({ ...a, t: a.t.replace(/\d+% full/, `${p}% full`) }); }
    }
    else if (a.type === "fc") { const p = a.t.match(/(\d+)% over/); if (!p || +p[1] > +th[5]) out.push(a); }
    else if (a.type === "idle") { if (NOW - mins(a.t.match(/since (\d+:\d+)/)[1]) > +th[6]) out.push(a); }
    else if (a.type === "tomorrow") { if (mins(th[7]) <= NOW) out.push(a); }
    else out.push(a);
  });
  // Stores a changed threshold now catches
  stores.forEach(st => {
    const s = [st.name, st.sub].join(" · "), m = storeSummary(st.id), over = overOf(m), norm = normOf(st.id);
    if (!has.has("fte" + st.id) && m.capT && m.capT <= +th[1]) out.push({ p: "high", type: "fte", c: "No capacity", t: `Capacity today ${m.capT}, at or below ${th[1]}`, s });
    if (!has.has("prod" + st.id) && st.prep > norm) out.push({ p: "med", type: "prod", c: "Slow prep", t: `Slow prep: ${st.prep.toFixed(1)} min/item (norm ${norm})`, s });
    if (!has.has("fc" + st.id) && over > +th[5] && (editedIds().includes(st.id) || (+th[5] < D.thresholds[5][1] && over <= D.thresholds[5][1]))) out.push({ p: "med", type: "fc", c: "Day forecast", t: `Orders forecast ${over}% over capacity today`, s });
  });
  return out;
}
const dayLabel = () => PERIODS[S.day].replace("Tomorrow, ", "");
// A future day has no live events: only what can be known in advance (capacity not set, forecast against capacity)
let planKey = null, planList = [];
function planAlerts() {
  const key = JSON.stringify([S.day, S.fp, S.app.th[1], S.app.th[5]]);
  if (key === planKey) return planList;
  const day = dayLabel(), out = [];
  Object.values(ALL).slice(0, 10).forEach(st => {
    const s = [st.name, st.sub].join(" · "), m = storeSummary(st.id), over = overOf(m);
    if (!m.capT || m.capT <= +S.app.th[1]) {
      if (!m.capT && m.fcT) out.push({ p: "med", type: "fc", c: "Day forecast", t: `Orders forecast ${m.fcT} on ${day}, no capacity set`, s });
      out.push({ p: "low", type: "tomorrow", c: "Not set", t: `Capacity for ${day} not set`, s });
    } else if (over > +S.app.th[5]) out.push({ p: "med", type: "fc", c: "Day forecast", t: `Orders forecast ${over}% over capacity on ${day}`, s });
  });
  planKey = key; return (planList = out);
}
// Show switches and priorities apply to every notification; the most urgent come first
const activeAlerts = () => overAlerts().concat(S.day ? planAlerts() : liveAlerts()).filter(a => S.app.shw[TYPE_IDX[a.type]])
  .map(a => ({ ...a, p: PRIO[S.app.thp[TYPE_IDX[a.type]]] })).sort((a, b) => RANKP[a.p] - RANKP[b.p]);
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
    s.internal = it > 0 ? { [internalType(s, day)]: it } : {}; s.market = distribute(s.com - it, D.partners[day > 0 ? "next" : "today"], R);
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
    const pinned = isPipera(id) && slots.length >= 6 && S.day === 0 && SHIFTS.every((g, si) => fteOf(si) === baseShiftFte(id, si));
    if (pinned) pinPipera(slots);
    else SHIFTS.forEach((g, si) => {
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
    // Sample data: Pipera's 12:00 slot is the one filling up (98%, as on the Figma store screen). Orders move from 13:00, so totals stay.
    if (!pinned && id === 3 && S.day === 0 && slots[4]?.cap) {
      const a = slots[4], b = slots[5], move = Math.max(0, Math.min(b.com, Math.round(a.cap * .98) - a.com));
      a.com += move; b.com -= move; a.res = Math.min(a.res, a.cap - a.com); a.av = a.cap - a.com - a.res; b.av = b.cap - b.com - b.res;
      [a, b].forEach(x => { x.internal = undefined; x.market = undefined; });
    }
    return slots;
  }
  // Orders vs target: same format as on the account page (percent vs target + change); the two numbers go in the hover text
  const ordCard = (ek, tk) => { const p = Math.round((ek / tk - 1) * 100), h = D.hash("ord" + ek + "|" + tk); return ["Orders vs target", signed(p) + "%", (h % 2 ? "+" : "−") + (1 + h % 3) + "%", 1, `${ek} orders of ${tk} target`]; };
  // Scale slot values so their sums equal the targets; the last slot takes the rounding remainder
  // Pipera's Delivery day: three slots are over the closing threshold (12:00 the fullest), the rest share what is left
  const isPipera = id => ALL[id]?.name === "Șos. Pipera 45";
  function pinPipera(slots) {
    fitTotals(slots, PIPERA.All);
    const hot = { 0: .93, 2: .9, 4: .98 };
    Object.entries(hot).forEach(([i, u]) => { slots[i].com = Math.round(slots[i].cap * u); });
    const rest = slots.filter((x, i) => !(i in hot));
    let left = PIPERA.All.com - slots.reduce((a, x, i) => a + (i in hot ? x.com : 0), 0), cap = sum(rest, "cap");
    rest.forEach(x => { const v = Math.round(x.cap * left / cap); x.com = v; left -= v; cap -= x.cap; });
    slots.forEach(x => { x.av = x.cap - x.com; });
  }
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
    if (collect && isPipera(id) && day === 0) fitTotals(slots, PIPERA.Collect);
    const LIM = fixture && !half ? [80, 70, 60, 65, 80, 80, 70, 60] : fixture && half ? HALF.map(h => h.f) : null;
    // Fulfilment capacity (cap) is the basis of every figure; an override changes it (0 closes the slot).
    // Committed orders are already placed: an override never lowers them, so a slot can be over capacity.
    slots.forEach((s, i) => {
      s.max = maxCap(s.cap);
      const raw = String(S.fp[editKey(collect, id, i)] ?? "").trim(); if (raw === "" || isNaN(+raw)) return;
      const v = Math.min(s.max, Math.max(0, Math.floor(+raw)));
      if (v === 0) Object.assign(s, { cap: 0, res: 0, av: 0, locked: true, internal: undefined, market: undefined });
      else if (v !== s.cap) { s.cap = v; s.res = Math.max(0, Math.min(s.res, v - s.com)); s.av = Math.max(0, v - s.com - s.res); s.internal = undefined; s.market = undefined; }
    });
    // Delivery limit: never above fulfilment capacity; default ~90% of it (rounded down to 5), not below used orders (rounded up to 5)
    slots.forEach((s, i) => {
      const used = s.com, up5 = x => Math.ceil(x / 5) * 5, lo = x => Math.floor(x / 5) * 5, lo5 = LIM ? LIM[i] : Math.max(lo(s.cap * .9), up5(used));
      const dr = String(S.dp[editKey(collect, id, i)] ?? "").trim(), ov = dr !== "" && !isNaN(+dr) ? Math.max(0, Math.floor(+dr)) : null;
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
      raw = { pick: 36 + (D.hash(id) % 15), items: Math.round(comT * 1.11), prep: st.prep, ord: [isPipera(id) && day === 0 ? PIPERA[service].ord : ek, tk] };
      kpis = [["Picks per hour", String(36 + (D.hash(id) % 15)), "+" + d(), 1], ["Items to prepare", String(Math.round(comT * 1.11)), "+" + d() + "%", 1], ["Prep time, min/item", st.prep.toFixed(1), "+0." + d(), 1],
        ["Capacity use", util + "%", "+" + d() + "%", 1], ["Forecast vs capacity", signed(vsF) + "%", "+" + d() + "%", 1], ordCard(...raw.ord)];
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
    let kpis = d.kpis, ord = d.raw && d.raw.ord;
    if (d.raw && col.raw) {
      const a = d.raw, b = col.raw; ord = [a.ord[0] + b.ord[0], a.ord[1] + b.ord[1]];
      const items = a.items + b.items, hours = a.items / a.pick + b.items / b.pick;
      const val = {
        "Capacity use": pct(comT, capT) + "%", "Forecast vs capacity": signed(capT ? Math.round((fcT / capT - 1) * 100) : 0) + "%",
        "Picks per hour": String(hours ? Math.round(items / hours) : a.pick), "Items to prepare": String(items),
        "Prep time, min/item": (items ? (a.prep * a.items + b.prep * b.items) / items : a.prep).toFixed(1)
      };
      kpis = d.kpis.map(k => k[0] === "Orders vs target" ? Object.assign(ordCard(ord[0], ord[1]), { 2: k[2] }) : [k[0], val[k[0]], ...k.slice(2)]);
    }
    // The change shown next to a figure moves with the figure when capacity is edited
    if (d.raw && Object.keys(S.fp).some(k => k.startsWith(S.day + "|") && +k.split("|")[1].replace(/^c/, "").split(":")[0] === id)) {
      const saved = S.fp; S.fp = {}; const base = storeSummary(id); S.fp = saved;
      const num = v => parseFloat(String(v).replace("−", "-"));
      kpis = kpis.map((k, i) => k[0] === "Capacity use" || k[0] === "Forecast vs capacity" ? [k[0], k[1], signed(num(base.kpis[i][2]) + num(k[1]) - num(base.kpis[i][1])) + "%", ...k.slice(3)] : k);
    }
    // the real numbers behind each percentage, shown on the store page cards
    const behind = { "Capacity use": [comT, capT, "orders"], "Forecast vs capacity": [fcT, capT, "capacity"], "Orders vs target": ord && [...ord, "target"] };
    kpis = kpis.map(k => k[1] !== "—" && behind[k[0]] ? Object.assign(k.slice(), { sub: `${behind[k[0]][0]} of ${behind[k[0]][1]} ${behind[k[0]][2]}` }) : k);
    return { slots, capT, fcT, comT, comPct: pct(comT, capT), kpis, ord };
  }
  // One per-store notification list: overview cards, both drawers and the store page all read D.alerts through this.
  function storeAlerts(m) {
    const list = activeAlerts().filter(a => sName(a) === m.st.name);
    return { count: list.length, list };
  }
  const SVC = ["Fast delivery", "Same day", "Next day"], SVC_W = [.15, .45, .25];
  // All stores shows the same figures as the store page: Service "All" is the page's Delivery + Collect totals, "Collect" its Collect grid.
  // The three delivery types split the Delivery figures exactly, so the four services add up to All.
  function rowView(s) {
    const i = SVC.indexOf(S.service);
    if (i < 0) {
      const all = S.service === "All", m = all ? storeSummary(s.id) : buildModel(s.id, "Collect");
      if (!s.cap) return Object.assign({}, s, { forecast: m.fcT });
      return Object.assign({}, s, { cap: m.capT, used: m.comT, forecast: m.fcT, vs: m.capT ? Math.round((m.fcT / m.capT - 1) * 100) : 0, ord: all ? m.ord : m.raw && m.raw.ord });
    }
    const d = buildModel(s.id, "All"), part = v => alloc(v, SVC_W)[i];
    if (!s.cap) return Object.assign({}, s, { forecast: part(d.fcT) });
    const cap = part(d.capT), used = part(d.comT), forecast = part(d.fcT), o = d.raw && d.raw.ord;
    return Object.assign({}, s, { cap, used, forecast, vs: cap ? Math.round((forecast / cap - 1) * 100) : 0, ord: o ? [part(o[0]), part(o[1])] : undefined });
  }
  const plain = v => String(v).normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const matches = s => { const q = plain(S.q); if (!q) return true; const name = plain(s.name); return q.split(" ").every(w => name.includes(w)) || codeOf(s).toLowerCase() === q; };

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
  const gapOf = v => { const o = ordersOf(v); return o && o[1] ? Math.round((o[0] / o[1] - 1) * 100) : null; };
  const SORT_KEY = {
    mk: v => { if (NOMK.includes(v.id)) return -1; const n = closedN(ALL[v.id]); return n === "all" ? 99 : n; },
    fte: v => v.fte,
    use: v => v.cap ? pct(v.used, v.cap) : null,
    fc: v => v.cap ? v.vs : null, // by percent over capacity; stores with none have their own status filter
    prep: v => v.prep ? v.prep : null,
    earn: v => gapOf(v)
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

export { storeImpact, D, DAYF, HOURS, SHIFTS, PERIODS, REASONS, DEL_MAX, editKey, perFte, NOMK, vsText, pct, signed, range, codeOf, sum, total, plural, ordersOf, sortRows, pageItems, internalType, dayLabel, buildModel, rowView, matches, storeSummary, closedN, mkLimit, slotClosed, activeAlerts, sName, gapOf, closedSlots, normOf, thImpact, impactText, slowPrep, tightest };

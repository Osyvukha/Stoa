/* Stoa prototype · vanilla JS, hash routes named after Figma frames (see README).
   Numbers marked PLACEHOLDER in README are generated, not from Figma. */
(function () {
  const D = window.DATA, ALL = D.all;
  const $app = document.getElementById("app"), $tip = document.getElementById("tip");

  // Exact Stoa logo from Figma (Logo/Stoa final): green tile + outlined Euclid Flex Bold wordmark. Wordmark colour follows CSS `color`.
  const LOGO_TILE = () => `<path fill="currentColor" fill-rule="evenodd" d="M0 17.3333C0 7.7604 7.7604 0 17.3333 0H62.6667C72.2396 0 80 7.7604 80 17.3333V62.6667C80 72.2396 72.2396 80 62.6667 80H4C1.79086 80 0 78.2091 0 76V17.3333ZM20.6668 17.3334H31.3335A3.33333 3.33333 0 0 1 34.6668 20.6667V36.6666A8.6667 8.6667 0 0 0 43.3335 45.3333H59.3335A3.33333 3.33333 0 0 1 62.6668 48.6666V59.3333A3.33333 3.33333 0 0 1 59.3335 62.6666H20.6668A3.33333 3.33333 0 0 1 17.3335 59.3333V20.6667A3.33333 3.33333 0 0 1 20.6668 17.3334ZM43.3333 17.3334H59.3334A3.33333 3.33333 0 0 1 62.6667 20.6667V36.6667A3.33333 3.33333 0 0 1 59.3334 40H43.3333A3.33333 3.33333 0 0 1 40 36.6667V20.6667A3.33333 3.33333 0 0 1 43.3333 17.3334Z"/>`; // one compound path: the L and the box are real cut-outs
  const LOGO_WORD = `<path fill="currentColor" d="M118.958 65.5634C110.459 65.5634 104.474 62.301 101 55.7746L109.521 48.8028C110.648 50.5863 112.033 52.0651 113.676 53.2394C115.366 54.4137 117.056 55 118.746 55C121.938 55 123.535 53.8028 123.535 51.4084C123.535 50.2817 123.09 49.3186 122.197 48.5211C121.352 47.7236 119.85 46.831 117.69 45.8451L114.873 44.5775C111.07 42.8873 108.16 40.7042 106.141 38.0282C104.169 35.3046 103.183 32.2535 103.183 28.8732C103.183 24.6479 104.685 21.1972 107.69 18.5211C110.741 15.7976 114.31 14.4366 118.394 14.4366C121.305 14.4366 123.864 14.9067 126.07 15.8451C128.276 16.7377 130.389 18.3574 132.408 20.7042L124.803 28.7324C123.583 27.2306 122.502 26.2447 121.563 25.7747C120.671 25.2588 119.614 25 118.394 25C117.361 25 116.445 25.3046 115.648 25.9155C114.896 26.5264 114.521 27.3715 114.521 28.4507C114.521 29.6708 115.014 30.7271 116 31.6197C117.033 32.4648 118.794 33.4278 121.282 34.507L123.958 35.7042C131.234 38.9437 134.873 43.9437 134.873 50.7042C134.873 55.1637 133.371 58.7553 130.366 61.4788C127.408 64.2024 123.606 65.5634 118.958 65.5634ZM161.685 65H151.966C148.632 65 146.003 64.0369 144.079 62.1126C142.153 60.1884 141.192 57.5352 141.192 54.1549V39.0845H136.614L134.29 29.7887H141.192V24.5071L151.826 19.2254V29.7887H162.952L160.628 39.0845H151.826V51.1267C151.826 52.6285 152.13 53.7095 152.741 54.3662C153.398 54.9771 154.454 55.2817 155.91 55.2817H161.685V65ZM195.412 60.2112C191.843 63.7799 187.525 65.5634 182.454 65.5634C177.384 65.5634 173.063 63.7799 169.496 60.2112C165.928 56.6426 164.144 52.3715 164.144 47.3944C164.144 42.4172 165.928 38.1461 169.496 34.5775C173.063 31.0088 177.384 29.2254 182.454 29.2254C187.525 29.2254 191.843 31.0088 195.412 34.5775C198.979 38.1461 200.764 42.4172 200.764 47.3944C200.764 52.3715 198.979 56.6426 195.412 60.2112ZM176.961 53.3803C178.415 54.882 180.246 55.6338 182.454 55.6338C184.66 55.6338 186.468 54.882 187.877 53.3803C189.331 51.831 190.06 49.8363 190.06 47.3944C190.06 44.9525 189.331 42.9806 187.877 41.4789C186.468 39.9296 184.66 39.1549 182.454 39.1549C180.246 39.1549 178.415 39.9296 176.961 41.4789C175.553 42.9806 174.849 44.9525 174.849 47.3944C174.849 49.8363 175.553 51.831 176.961 53.3803ZM228.72 65V62.9577C226.607 64.6954 224.025 65.5634 220.973 65.5634C215.903 65.5634 211.796 63.7799 208.65 60.2112C205.503 56.6426 203.931 52.3715 203.931 47.3944C203.931 42.4172 205.503 38.1461 208.65 34.5775C211.796 31.0088 215.903 29.2254 220.973 29.2254C223.979 29.2254 226.56 30.118 228.72 31.9014V29.7887H239.354V65H228.72ZM222.734 55.8451C225.222 55.8451 227.218 54.882 228.72 52.9577V41.9014C227.171 39.9296 225.176 38.9437 222.734 38.9437C220.292 38.9437 218.32 39.7658 216.819 41.4084C215.363 43.0053 214.635 45 214.635 47.3944C214.635 49.7887 215.363 51.8081 216.819 53.4507C218.32 55.0475 220.292 55.8451 222.734 55.8451Z"/>`;
  // Logo lockup copied unchanged from the logo file (Stoa · Final logo, "Stoa lockup" 238:346), 80-unit grid. h = old box height (tile = h × 24/28).
  const logo = (h, cls) => `<svg class="stoa-logo ${cls || ""}" height="${(h * 24 / 28).toFixed(1)}" viewBox="0 0 239.354 80" fill="none" role="img" aria-label="Stoa">${LOGO_TILE()}${LOGO_WORD}</svg>`;
  const logoMark = (s) => `<svg class="stoa-mark on-dark" width="${(s * 24 / 28).toFixed(1)}" height="${(s * 24 / 28).toFixed(1)}" viewBox="0 0 80 80" fill="none" role="img" aria-label="Stoa">${LOGO_TILE()}</svg>`;
  // ---------- icons ----------
  const svg = (p, s = 18, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    down: svg('<path d="m6 9 6 6 6-6"/>'), up: svg('<path d="m6 15 6-6 6 6"/>'), right: svg('<path d="m9 6 6 6-6 6"/>'), x: svg('<path d="M18 6 6 18M6 6l12 12"/>', 20),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 20),
    warn: svg('<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>', 16), circ: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h.01"/>', 16),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 16), check: svg('<path d="m5 12 5 5 9-10"/>', 16),
    menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    colL: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M15 10l-2 2 2 2"/>', 20), colR: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M14 10l2 2-2 2"/>', 20),
    tUp: svg('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>', 14), tDown: svg('<path d="M3 7l6 6 4-4 8 8M15 17h6v-6"/>', 14),
    kGauge: svg('<circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>', 16), kCart: svg('<path d="M3 4h3l2 12h10l2-8H7"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>', 16), kUser: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', 16), kRef: svg('<path d="M20 11a8 8 0 0 0-14-4M4 5v3h3M4 13a8 8 0 0 0 14 4M20 19v-3h-3"/>', 16), kTray: svg('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 14h5l1 2h4l1-2h5"/>', 16), kCheck: svg('<path d="m5 12 5 5 9-10"/>', 16)
  };
  const prioIcon = { high: I.circ, med: I.warn, low: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>` };
  const MENU = [
    ["capacity", "Capacity", "r19/default", svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')],
    ["orders", "Orders", "orders", svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')],
    ["picking", "In-store picking", "picking", svg('<path d="M3 4h3l2 12h10l2-8H7"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>')],
    ["couriers", "Couriers", "couriers", svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')]
  ];

  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  // ---------- routes (one per Figma screen on "Stoa - Draft 4 11.26.2026", plus a few extra states) ----------
  const ROUTES = [
    ["Notifications (R19–R20)", [["r19/default", "R19 · All stores · 13 notifications (default)"], ["r19/one", "R19 · All stores · 1 notification"], ["r19/zero", "R19 · All stores · 0 notifications"], ["r19/collapsed", "R19 · All stores · 13 notifications · collapsed"], ["r19/one-collapsed", "R19 · All stores · 1 notification · collapsed"], ["r19/alerts-drawer", "R19–R20 · Notifications drawer over All stores"], ["r20/thresholds", "R20 · Notification settings · Account level"]]],
    ["Same-day control and settings (R6–R7, R55)", [["r6/main", "R6–R7 · Main · FTE column with 7-day sparkline (panel closed)"], ["r55/account-settings", "R55 · Account settings panel"], ["r6/main-no-marketplaces", "R6–R7 · Main · stores without marketplaces"]]],
    ["Store detail (R2, R6–R7)", [["r2/collapsed", "R2 · Committed breakdown"], ["r2/timeslot", "R2 · Time slot details drawer"], ["r2/store-settings", "R2 · Store settings drawer (opened from Store detail)"], ["r2/expanded", "R2 · Capacity vs. forecast · expanded"], ["r2/closed", "R2 · Closed store"], ["r2/collect", "R2 · Collect · Store detail"], ["r2/no-marketplaces", "R2 · Store without marketplaces"]]],
    ["Design options (R39, R40)", [["r39/option4", "R39 · Option 4 status column"], ["r39/option2", "R39 · Option 2 header chips"], ["r39/option5", "R39 · Option 5 slim banner"], ["r40/a", "R40 · Variant A"], ["r40/b", "R40 · Variant B"]]],
    ["Access and roles (R24–R25)", [["r24/signin", "R24–R25 · Desktop · Sign in"], ["r24/signin-validation", "R24–R25 · Desktop · Sign in · Field validation"], ["r24/signin-error", "R24–R25 · Desktop · Sign in · Backend error"], ["r24/signin-mobile", "R24–R25 · Mobile · Sign in"]]],
    ["Extra states and placeholders (no Figma frame)", [["r21/restriction", "Order restriction"], ["store/12/collapsed", "Generated store (placeholder data)"], ["orders", "Orders"], ["picking", "In-store picking"], ["couriers", "Couriers"]]]
  ];
  const EMBED = /[?&]embed\b/.test(location.search);

  const S = {
    mobileMenu: false, protoOpen: false, menuCollapsed: lsGet("stoa.menu") === "collapsed",
    q: "", service: "All", region: "All", page: 1, per: 10, mkOnly: false, attOpenStore: true, alertFilter: "all", agClosed: {}, sas: null, sasTy: null, ordFilter: "All",
    so: {}, sort: { k: null, d: null }, day: 0, chart: "collapsed", curId: 2, tab: "Capacity", stack: [], hl: -1, reopened: {},
    app: { prot: String(D.account.protect), th: D.thresholds.map(t => String(t[1])), thp: D.thresholds.map(t => t[3]), shw: D.thresholds.map(t => t[5]), touched: false },
    st: null, setBase: null, storeSet: { 2: { perFte: "150", norm: "1.2" } }, dp: {}, fp: {},  ss: null, ssBase: null,
    rsOn: true, rsResume: "20", rsBase: null, resumed: false,
    cf: null, storeNotif: {}, fteSaved: {}, shiftOv: {}, fte: null, fteBase: null, fteKey: null, keepSave: false
  };
  S.rsBase = JSON.stringify([S.rsOn, S.rsResume]);

  // ---------- route parsing ----------
  const route = () => { const r = (location.hash || "").replace(/^#\/?/, ""); return r || "r19/default"; };
  const go = r => { location.hash = "#/" + r; };
  function parse(r) {
    const P = { r, page: "all", key: "default", id: null, chart: null, drawer: null, slot: null, shift: 0, fstate: "", variant: null, pin: false };
    let m;
    if (r === "orders" || r === "picking" || r === "couriers") return Object.assign(P, { page: r });
    if (r === "r24/signin") return Object.assign(P, { page: "signin" });
    if (r === "r24/signin-validation" || r === "r24/signin-error") return Object.assign(P, { page: "signin", sstate: r.slice(11) });
    if (r === "r24/signin-mobile") return Object.assign(P, { page: "signin-mobile" });
    if (/^r19\/(default|collapsed|one|one-collapsed|zero)$/.test(r)) return Object.assign(P, { key: r.slice(4) });
    const allD = { "r19/alerts-drawer": "alerts", "r20/thresholds": "notif", "r55/account-settings": "account", "r19/store-alerts": "sas", "r6/main": null };
    if (r === "r21/restriction") return Object.assign(P, { page: "store", id: 2, chart: "collapsed", drawer: "restriction" });
    if (r in allD) return Object.assign(P, { drawer: allD[r] });
    if (r === "r6/main-no-marketplaces") return Object.assign(P, { noMk: true });
    if (r === "r2/no-marketplaces") return Object.assign(P, { page: "store", id: 2, chart: "collapsed", noMk: true });
    const vr = { "r39/option2": "o2", "r39/option4": "o4", "r39/option5": "o5" };
    if (r in vr) return Object.assign(P, { variant: vr[r] });
    if (r === "r40/a" || r === "r40/b") return Object.assign(P, { page: "store", id: 2, chart: "expanded", variant: r.slice(4), pin: true });
    if (r === "r2/half-hour") return Object.assign(P, { page: "store", id: 2, chart: "expanded", pin: false, half: true });
    if (r === "r2/collapsed" || r === "r2/expanded") return Object.assign(P, { page: "store", id: 2, chart: r.slice(3), pin: r === "r2/expanded" });
    if (r === "r2/timeslot") return Object.assign(P, { page: "store", id: 2, chart: "collapsed", drawer: "timeslot", slot: 4 });
    if (r === "r2/collect") return Object.assign(P, { page: "store", id: 2, chart: "collapsed", svc: "Collect" });
    if (r === "r2/closed") return Object.assign(P, { page: "store", id: 1, chart: "collapsed" });
    if (r === "r2/store-settings") return Object.assign(P, { page: "store", id: 2, drawer: "store" });
    if ((m = r.match(/^r6\/set-fte$/))) return Object.assign(P, { page: "store", id: 2, chart: "collapsed", drawer: "fte", shift: 0 });
    if ((m = r.match(/^store\/(\d+)\/(collapsed|expanded|settings|alerts|timeslot\/(\d+)|set-fte\/([01])(-error|-saved)?)$/)) && +m[1] < ALL.length) {
      const o = { page: "store", id: +m[1] };
      if (m[2] === "collapsed" || m[2] === "expanded") o.chart = m[2];
      else if (m[2] === "settings") o.drawer = "store";
      else if (m[2] === "alerts") o.drawer = "salerts";
      else if (m[3] !== undefined) { o.drawer = "timeslot"; o.slot = +m[3]; }
      else { o.drawer = "fte"; o.shift = +m[4]; o.fstate = m[5] ? m[5].slice(1) : ""; }
      return Object.assign(P, o);
    }
    return null;
  }
  const storeRoute = (id, chart) => { chart = chart || "collapsed"; return id === 2 ? "r2/" + chart : id === 1 && chart === "collapsed" ? "r2/closed" : `store/${id}/${chart}`; };
  const fteRoute = (id, sh, st) => !st && id === 2 && sh === 0 ? "r6/set-fte" : `store/${id}/set-fte/${sh}` + (st ? "-" + st : "");
  const slotRoute = (id, i) => id === 2 && i === 4 ? "r2/timeslot" : `store/${id}/timeslot/${i}`;
  const settingsRoute = id => id === 2 ? "r2/store-settings" : `store/${id}/settings`;
  const closeTarget = P => S.stack.length ? S.stack.pop() : P && P.page === "store" ? storeRoute(P.id, P.chart || S.chart) : "r19/default";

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
  // Stores that do not work with marketplaces (Figma R6–R7 "stores without marketplaces", R2 "Store without marketplaces"). Only on those two routes.
  const NOMK = [2, 6, 8]; let noMkView = false;
  const subOf = st => NOMK.includes(st.id) ? st.sub + " · No marketplaces" : st.sub;
  const mkBadge = st => {
    if (st.id === 2 || (noMkView && NOMK.includes(st.id))) return '<span class="badge sm b-gray">No marketplaces</span>';
    const n = st.id === 2 ? 3 : closedN(st), tipC = `Marketplaces close above ${mkLimit()}% full. Change in Settings`;
    if (n === "all") return `<span class="badge sm b-red" title="${tipC}">Closed</span>`;
    if (n) return `<span class="badge sm b-orange" title="${tipC}">Closed for ${n} ${n === 1 ? "slot" : "slots"}</span>`;
    const tip = st.cap && pct(st.used, st.cap) > mkLimit() ? ` title="No slot above ${mkLimit()}% full. Tightest slot: ${tightest(st)}%"` : "";
    return `<span class="badge sm b-green"${tip}>Open</span>`;
  };
  // Threshold guardrail: how many Delivery slots (today, all stores) change state if the threshold moves from -> to, using the same rule as slotClosed.
  const closedAt = (s, th) => !s.cap || (s.cap - s.av) / s.cap * 100 > 100 - th;
  function thImpact(from, to) {
    let n = 0, m = 0;
    Object.values(ALL).forEach(st => { if (!st.cap) return; const sl = baseSlots(st), a = sl.filter(x => closedAt(x, from)).length, b = sl.filter(x => closedAt(x, to)).length; if (a !== b) { n += Math.abs(b - a); m++; } });
    return { n, m, close: to > from };
  }
  const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const impactText = im => im.close ? `Would close ${plural(im.n, "more slot")} in ${plural(im.m, "store")}` : `Would reopen ${plural(im.n, "slot")} in ${plural(im.m, "store")}`;
  const RES_TIP = "Held for a customer, not yet confirmed. Counts as used capacity.";
  const infoIc = `<button type="button" class="info" title="${RES_TIP}" aria-label="Reserved: ${RES_TIP}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></button>`;
  const slowPrep = () => +S.app.th[2];
  const TYPE_IDX = { closed: 0, fte: 1, prod: 2, prepup: 3, fill: 4, fc: 5, idle: 6 };
  const akey = a => a.t + "|" + a.s;
  const activeAlerts = () => D.alerts.filter(a => (!S.app.touched || TYPE_IDX[a.type] === undefined || S.app.shw[TYPE_IDX[a.type]]));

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
    if (!st.cap) { const fcs = alloc(Math.round(st.forecast * f * df), SHAPE); return HOURS.map((r, i) => ({ r, cap: 0, com: 0, res: 0, av: 0, fc: fcs[i] })); }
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
  function buildModel(id) {
    const st = ALL[id], day = S.day, collect = S.service === "Collect";
    const fixture = id === 2 && day === 0 && !collect;
    const R = D.rng(D.hash(id + "|" + day + "|" + S.service));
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
    const kr = D.rng(D.hash(id + "k" + day + S.service)), d = () => 1 + Math.floor(kr() * 3);
    let kpis;
    if (id === 2 && day === 0) kpis = [["Picks per hour", collect ? "18" : "46", "+3", 1], ["Items to prepare", collect ? "142" : "388", "+6%", 4], ["Prep time, min/item", "1.9", "+0.1", 1], ["Capacity use", util + "%", "+2%", 4], ["Forecast vs capacity", signed(Math.round((fcT / capT - 1) * 100)) + "%", "+1%", 1], Object.assign(collect ? ordCard(215, fcT) : ordCard(438, 490), { 2: "\u22123%" })];
    else if (closed) kpis = [["Picks per hour", "—", "", 1], ["Items to prepare", "—", "", 1], ["Prep time, min/item", "—", "", 1], ["Capacity use", "—", "", 1], ["Forecast vs capacity", "—", "", 1], ["Orders vs target", "—", "", 1]];
    else {
      const pick = Math.max(1, Math.round(st.fte * 1.55 * (collect ? .4 : 1))), vsF = capT ? Math.round((fcT / capT - 1) * 100) : 0, [ek, tk] = ordersOf(st, fcT);
      kpis = [["Picks per hour", String(36 + (D.hash(id) % 15)), "+" + d(), 1], ["Items to prepare", String(Math.round(comT * 1.11)), "+" + d() + "%", 1], ["Prep time, min/item", st.prep.toFixed(1), "+0." + d(), 1],
        ["Capacity use", util + "%", "+" + d() + "%", 1], ["Forecast vs capacity", signed(vsF) + "%", "+" + d() + "%", 1], ordCard(ek, tk)];
    }
    kpis = [3, 4, 0, 1, 2, 5].map(i => kpis[i]); // Capacity use, Forecast over capacity, then the rest
    return { id, st, slots, fixture, closed, collect, capT, fcT, comT, comPct: pct(comT, capT), kpis };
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

  // route enter: seed demo states
  let lastRoute = null, curP = null;
  // Settings drawers ask before dropping unsaved edits
  function closeDrawer(P) {
    if (P && isSettings(P.drawer) && S.st && JSON.stringify(S.st) !== S.setBase) openModal({ title: "Discard changes?", body: "Your unsaved changes will be lost.", cancel: "Keep editing", ok: "Discard", onOk: () => go(closeTarget(P)) });
    else go(closeTarget(P));
  }
  const isSettings = d => d === "account" || d === "notif" || d === "snotif";
  function enter(P, pp) {
    const r = P.r; if (r === lastRoute) return;
    if (P.page === "store") { S.curId = P.id; if (P.chart) S.chart = P.chart; }
    S.half = !!P.half;
    if (P.svc) S.service = P.svc; else if (pp && pp.svc) S.service = "All";
    if (P.drawer === "fte") {
      const key = P.id + ":" + P.shift, same = pp && pp.drawer === "fte" && pp.id === P.id && pp.shift === P.shift;
      if (!same || S.fteKey !== key || P.fstate === "error" || (P.fstate === "saved" && !S.keepSave)) {
        S.fteKey = key; S.fte = shiftWeek(P.id, P.shift).map(d => d.fte.toFixed(1)); S.fteBase = JSON.stringify(S.fte);
        if (P.fstate === "error") S.fte[2] = "2.3";
        if (P.fstate === "saved" && !S.keepSave) { S.fte[1] = "2.5"; S.fte[2] = "2.5"; S.fteBase = JSON.stringify(S.fte); }
      }
    }
    if (isSettings(P.drawer) && !(pp && isSettings(pp.drawer))) { { const base = P.drawer === "snotif" && S.storeNotif[P.id] ? S.storeNotif[P.id] : S.app; S.st = { prot: S.app.prot, th: base.th.slice(), thp: base.thp.slice(), shw: base.shw.slice() }; } S.setBase = JSON.stringify(S.st); }
    if (P.drawer === "store" && !(pp && pp.drawer === "store" && pp.id === P.id)) { const c = S.storeSet[P.id] || {}; S.ss = { perFte: String(c.perFte || D.account.perFte), norm: String(c.norm || D.account.norm), lim: String(c.lim || limShow(S.app.prot)) }; S.ssBase = JSON.stringify(S.ss); }
    if (P.drawer === "restriction") { S.rsOn = true; S.rsResume = "20"; S.rsBase = JSON.stringify([S.rsOn, S.rsResume]); S.resumed = false; }
    if (P.drawer === "timeslot" && !(pp && pp.drawer === "timeslot")) S.tab = "Capacity";
    if (!P.drawer) S.stack = [];
    S.mobileMenu = false; S.protoOpen = false; S.keepSave = false; $tip.style.display = "none";
    lastRoute = r;
  }

  // ---------- small UI helpers ----------
  const periodSelect = () => `<select id="period" class="select" data-k="period" aria-label="Date">${PERIODS.map((x, i) => `<option value="${i}" ${i === S.day ? "selected" : ""}>${x}</option>`).join("")}</select>`;
  const bar = (p, hot) => `<span class="bar ${p >= 100 ? "full" : ""} ${hot && p >= 90 ? "hot" : ""}"><i style="width:${Math.min(p, 100)}%"></i></span>`;
  // toasts sit centred in the visible area (right of the sidebar, left of an open drawer), 32px from the bottom
  function placeToasts(c) {
    const m = document.querySelector(".menu"), dr = document.querySelector(".drawer"), desk = innerWidth > 900;
    c.style.left = (desk && m ? Math.round(m.getBoundingClientRect().right) : 0) + "px"; c.style.right = (dr ? Math.round(innerWidth - dr.getBoundingClientRect().left) : 0) + "px";
  }
  function toast(msg) {
    const c = document.getElementById("toasts"); if (!c) return; placeToasts(c);
    const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.innerHTML = `<span class="t-ic" aria-hidden="true">${I.check}</span>`; const tx = document.createElement("span"); tx.className = "t-msg"; tx.textContent = msg; d.appendChild(tx); c.appendChild(d); setTimeout(() => d.remove(), 3500);
  }
  function toastUndo(msg, label, fn) {
    const c = document.getElementById("toasts"); if (!c) return; placeToasts(c);
    const d = document.createElement("div"); d.className = "toast has-act"; d.setAttribute("role", "status");
    const ic = document.createElement("span"); ic.className = "t-ic"; ic.setAttribute("aria-hidden", "true"); ic.innerHTML = I.check; const sp = document.createElement("span"); sp.className = "t-msg"; sp.textContent = msg; const b = document.createElement("button"); b.type = "button"; b.className = "toast-act"; b.textContent = label;
    b.addEventListener("click", () => { fn(); d.remove(); }); d.append(ic, sp, b); c.appendChild(d); setTimeout(() => d.remove(), 8000);
  }
  // Confirm modal (alertdialog) with its own focus trap; focus returns to the opener
  let modalOpener = null, modalCfg = null;
  const $modal = document.createElement("div"); $modal.id = "modal-root"; document.body.appendChild($modal);
  function openModal(cfg) {
    modalCfg = cfg; modalOpener = document.activeElement;
    $modal.innerHTML = `<div class="modal-scrim"></div><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="m-t" aria-describedby="m-d" tabindex="-1"><button type="button" class="m-x" data-m="cancel" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 id="m-t">${cfg.title}</h2><p id="m-d">${cfg.body}</p><div class="m-actions"><button type="button" class="btn" data-m="cancel">${cfg.cancel || "Cancel"}</button><button type="button" class="btn filled" data-m="apply">${cfg.ok}</button></div></div>`;
    $modal.querySelector('.m-actions [data-m="cancel"]').focus();
  }
  function closeModal(apply) {
    const cfg = modalCfg; modalCfg = null; $modal.innerHTML = "";
    if (apply && cfg) cfg.onOk(); else if (modalOpener && document.contains(modalOpener)) { try { modalOpener.focus(); } catch (e) {} }
    modalOpener = null;
  }
  $modal.addEventListener("click", ev => { if (capCfg) { const b = ev.target.closest("[data-m]"); if (b) closeCapEdit(b.dataset.m === "save"); else if (ev.target.classList.contains("modal-scrim")) closeCapEdit(false); return; } const b = ev.target.closest("[data-m]"); if (b) closeModal(b.dataset.m === "apply"); else if (ev.target.classList.contains("modal-scrim")) closeModal(false); });
  // Edit modal (Delivery/Collect limit, Fulfilment capacity) with reason; limit max = the slot's Fulfilment capacity, Fulfilment max = DEL_MAX placeholder
  let capCfg = null;
  const capName = (kind, collect) => kind === "dp" ? (collect ? "Collect" : "Delivery") + " limit" : "Fulfilment capacity";
  function openCapEdit(m, i, kind) {
    const s = m.slots[i], dp = kind === "dp", max = dp ? s.cap : DEL_MAX;
    capCfg = { id: m.id, i, kind, max, key: (m.collect ? "c" : "") + m.id + ":" + i, range: range(s.r), collect: m.collect, v: String(dp ? s.lim : s.cap), reason: "" };
    modalCfg = { capEdit: true }; modalOpener = document.activeElement; renderCapEdit(); $modal.querySelector("#ce-v").focus(); $modal.querySelector("#ce-v").select();
  }
  function capState() { const c = capCfg, raw = c.v.trim(), n = +raw, bad = raw === "" ? "Enter a number" : isNaN(n) || !Number.isInteger(n) || n < 0 ? "Enter a whole number" : n > c.max ? `Max ${c.max}` + (c.kind === "dp" ? " (Fulfilment capacity)" : "") : ""; return { bad, ok: !bad && c.reason !== "" }; }
  function renderCapEdit() {
    const c = capCfg, { bad, ok } = capState(), title = capName(c.kind, c.collect);
    $modal.innerHTML = `<div class="modal-scrim"></div><div class="modal cap-edit" role="dialog" aria-modal="true" aria-labelledby="m-t" tabindex="-1"><div class="ce-h"><h2 id="m-t">Edit ${title}</h2><button type="button" class="ce-x" data-m="cancel" aria-label="Close">${svg('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button></div>
      <p class="ce-s">Time slot ${c.range}.</p><label class="ce-l" for="ce-v">Orders</label>
      <div class="ce-row"><input class="input num${bad ? " err" : ""}" id="ce-v" type="number" min="0" max="${c.max}" step="1" value="${c.v}" data-ce="v" aria-describedby="ce-max${bad ? " ce-e" : ""}"${bad ? ' aria-invalid="true"' : ""}><span class="dp-h" id="ce-max">max ${c.max}</span></div>${bad ? `<span class="err-msg" id="ce-e" role="alert">${bad}</span>` : ""}
      <label class="ce-l" for="ce-r">Reason</label><select class="select" id="ce-r" data-ce="r" required><option value="" disabled ${c.reason ? "" : "selected"}>Select a reason</option>${REASONS.map(r => `<option${r === c.reason ? " selected" : ""}>${r}</option>`).join("")}</select>
      <div class="m-actions"><button type="button" class="btn" data-m="cancel">Cancel</button><button type="button" class="btn filled" data-m="save" ${ok ? "" : "disabled"}>Save</button></div></div>`;
  }
  $modal.addEventListener("input", ev => { if (!capCfg || ev.target.dataset.ce !== "v") return; capCfg.v = ev.target.value; const pos = ev.target.selectionStart; renderCapEdit(); const f = $modal.querySelector("#ce-v"); f.focus(); try { f.setSelectionRange(pos, pos); } catch (e) {} });
  $modal.addEventListener("change", ev => { if (capCfg && ev.target.dataset.ce === "r") { capCfg.reason = ev.target.value; renderCapEdit(); $modal.querySelector("#ce-r").focus(); } });
  function closeCapEdit(save) {
    const c = capCfg; if (save && (!c || !capState().ok)) return; capCfg = null; modalCfg = null; $modal.innerHTML = "";
    if (save) { (c.kind === "dp" ? S.dp : S.fp)[c.key] = String(+c.v.trim()); render(); toast(`${capName(c.kind, c.collect)} saved`); }
    else if (modalOpener && document.contains(modalOpener)) { try { modalOpener.focus(); } catch (e) {} }
    modalOpener = null;
  }
  const ph = `<div class="ph-note" role="note">Placeholder content. This page is not designed in Figma yet.</div>`;
  const gearBtn = label => `<button class="gear-btn" data-act="settings" aria-label="${label}" title="${label}">${I.gear}</button>`;
  const settingsBtn = label => `<button class="settings-btn" data-act="settings">${I.gear}<span>${label}</span></button>`;

  // ---------- shell ----------
  // Which direction is good for each KPI: 1 = up is good, -1 = up is bad, 0 = no judgement (neutral colour)
  const kpiGood = n => /^Orders vs target|^Available (FTE|pickers)|^Picks per hour|^Best store/.test(n) ? 1 : /^Prep time/.test(n) ? -1 : 0;
  const delta = k => { if (!k[2]) return ""; if (k[3] === 2) return `<span class="neutral">${k[2]}</span>`;
    const neg = /^[−-]/.test(k[2]), fc = k[0] === "Forecast vs capacity", over = fc && parseFloat(String(k[1]).replace("−", "-")) > 0, g = k[3] === 4 ? 1 : kpiGood(k[0]);
    const cls = fc ? (neg ? "flat" : "down") : g === 0 ? "flat" : (neg === (g < 0)) ? "up" : "down"; // green only when the change is good, red only when it is bad
    const base = S.day ? "the same weekday last week" : "the same time yesterday";
    return `<span class="${cls}" title="Change against ${base}">${neg ? I.tDown : I.tUp} ${k[2]}<span class="sr"> against ${base}</span></span>`; };
  let crumbHtml = ""; // breadcrumbs above the page title (Store capacity only)
  function shell(inner, title, controls, kpis, active, cls) {
    active = active || "capacity";
    const col = S.menuCollapsed;
    return `<div class="app">
      ${S.mobileMenu ? '<div class="nav-scrim" data-act="menu-close"></div>' : ""}<nav class="menu ${S.mobileMenu ? "open" : ""} ${col ? "collapsed" : ""}" aria-label="Main">
        <div class="logo"><span class="brand">${col ? logoMark(28) : logo(28, "on-dark")}</span><button class="xbtn menu-toggle" style="color:#fff" data-act="menu-toggle" aria-label="${col ? "Expand menu" : "Collapse menu"}" aria-expanded="${!col}" ${col ? 'title="Expand menu"' : ""}>${col ? I.colR : I.colL}</button></div>
        <div class="label">Main Menu</div>
        ${MENU.map(([k, l, to, ic]) => k !== "capacity" ? `<div class="item static" data-tip="${l}" ${col ? `title="${l}"` : ""}>${ic}<span class="lbl">${l}</span></div>` : `<button class="item ${active === k ? "active" : ""}" ${active === k ? 'aria-current="page"' : ""} data-act="nav" data-to="${to}" data-tip="${l}" aria-label="${l}" ${col ? `title="${l}"` : ""}>${ic}<span class="lbl">${l}</span></button>`).join("")}
        <hr><div class="label">Tools</div>
        <div class="item lang" data-tip="Language" ${col ? 'title="Language"' : ""}>${svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>')}<span class="lbl">Language</span><select aria-label="Language"><option>Eng</option><option>Ro</option></select></div>
        <button class="item" data-act="signout" data-tip="Sign out" aria-label="Sign out" ${col ? 'title="Sign out"' : ""}>${svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>')}<span class="lbl">Sign out</span></button>
      </nav>
      <main class="main">
        <header class="top">
          <div class="top-row"><div style="display:flex;gap:12px;align-items:center"><button class="burger" data-act="menu-open" aria-label="Open menu">${I.menu}</button><div class="ttl"><h1>${title}</h1></div></div><div class="top-controls">${controls}</div></div>
          ${crumbHtml ? `<div class="top-sub">${crumbHtml}</div>` : ""}
          <div class="kpis k${kpis.length}">${kpis.map(k => `<div class="kpi${k[0] === "Capacity use" ? " kpi-cap" : ""}${k[0].length > 20 ? " wrap" : ""}${kpiHl(k[0])}"${k[4] ? ` title="${k[4]}"` : ""}><div class="t"><span>${k[0].replace("/", "/<wbr>")}</span></div><div class="v"><b>${k[1]}</b>${delta(k)}</div></div>`).join("")}</div>
          ${kpis.some(k => k[2]) ? `<p class="kpi-note">Changes are vs ${S.day ? "the same weekday last week" : "yesterday at the same hour"}.</p>` : ""}
        </header>
        <div class="content ${cls || ""}">${inner}</div>
      </main></div>`;
  }

  // ---------- attention card ----------
  const idByName = n => ALL.findIndex(s => s.name === n);
  const alertStore = (name, rest) => { const id = idByName(name); return id < 0 ? `<span>${name}${rest ? " · " + rest : ""}</span>` : `<span><button class="st-link" data-act="store" data-id="${id}">${name}</button>${rest ? " · " + rest : ""}</span>`; };
  const alertHint = { "Reopen": "Store will take orders again", "Set pickers (FTE)": "Choose how many pickers work each shift", "Review": "Open the store and see the card behind this notification", "Manage": "Open the store and see the card behind this notification", "Add picker": "Open the store to add a picker" };
  function alertBtn(a, id) { return `<button class="act" data-act="alert" title="${alertHint[a.a] || ""}" data-a="${a.a}" data-id="${id}" data-ty="${a.type}" data-tt="${a.t.replace(/"/g, "&quot;")}">${a.a}</button>`; }
  const alertsOnly = n => n === 0 ? "No notifications" : `${n} notification${n === 1 ? "" : "s"}`;
  const sName = a => a.s.split(" · ")[0];
  const storeGroups = l => { const m = new Map(); l.forEach(a => { const k = sName(a); if (!m.has(k)) m.set(k, []); m.get(k).push(a); }); return [...m].map(([name, items]) => ({ name, items, top: items[0], p: items.some(a => a.p === "high") ? "high" : items.some(a => a.p === "med") ? "med" : "low" })); };
  const alertCount = l => alertsOnly(l.length) + (l.length ? " · " + new Set(l.map(sName)).size + " stores" : "");
  const grpTitle = g => { const t = g.top.a === "Manage" ? Object.assign({}, g.top, { a: "Review" }) : g.top; return { t, label: g.top.t.replace(/, norm [\d.]+/, "").replace(/ in \d+ h$/, "") }; };
  const grpRow = (g, drawer) => { const id = idByName(g.name), kind = g.top.s.split(" · ").slice(2).join(" · "), city = id >= 0 ? ALL[id].sub.split(" · ")[0] : g.top.s.split(" · ")[1] || "";
    const btn = id >= 0 ? `<button class="link" data-act="store" data-id="${id}" aria-label="View ${g.name}">View</button>` : "";
    const ic = a => `<span class="nic ${a.p}" aria-hidden="true">${prioIcon[a.p]}</span>`, n = g.items.length;
    const body = drawer ? `<ul class="nc-l">${g.items.map(a => `<li>${ic(a)}<span>${a.t}</span></li>`).join("")}</ul>`
      : `<ul class="nc-c">${(n > 3 ? g.items.slice(0, 3) : g.items).map(a => `<li>${ic(a)}<span>${a.c || a.t}</span></li>`).join("")}${n > 3 ? `<li class="more">+${n - 3} more</li>` : ""}</ul>`;
    return `<div class="nc ${g.items[0].restricted && drawer ? "rs" : ""}"><div class="nc-h"><div><b>${g.name}</b><span class="st-txt">${city} · ${kind}</span></div>${btn}</div>${body}</div>`; };
  const attPg = list => Math.min(S.attPg || 0, Math.max(0, Math.ceil(list.length / 3) - 1));
  function attention(list, open, count, ctxId) {
    if (count === 0) return "";
    const badge = alertCount(list);
    const body = count === 0 ? "" : !open ? "" : count === 0 ? `<p class="empty ok">${I.check}<span>${ctxId === undefined ? "All stores are within limits." : "This store is within limits."}</span></p>` : `<div class="att-list${ctxId === undefined ? "" : " chips-row"}">${ctxId === undefined ? storeGroups(list).slice(0, 3).map(g => grpRow(g, false)).join("") : list.slice(attPg(list) * 3, attPg(list) * 3 + 3).map(a0 => { const a = a0.a === "Manage" ? Object.assign({}, a0, { a: "Review" }) : a0; return `<div class="alert-row"><span class="ico ${a.p}">${prioIcon[a.p]}</span><div class="txt"><b title="${a.t}">${a.t}</b></div></div>`; }).join("")}</div>`;
    return `<section class="card${ctxId === undefined ? ' att-ov' : ''}" aria-label="Needs attention"><div class="att-head">${count === 0 ? `<div class="toggle static none"><h5 id="att-h">${badge}</h5></div>` : `<button class="toggle" data-act="att-toggle" aria-expanded="${open}">${open ? I.down : I.right}<h5 id="att-h">${ctxId === undefined ? badge : alertsOnly(count)}</h5></button>`}${count >= (ctxId !== undefined ? 4 : 3) ? (ctxId !== undefined ? (count > 3 && open ? `<div class="pager" role="group" aria-label="Notifications page"><button class="icon-btn" data-act="att-pg" data-d="-1" aria-label="Previous notifications"${attPg(list) === 0 ? " disabled" : ""}>${I.down.replace("<svg", '<svg style="transform:rotate(90deg)"')}</button><button class="icon-btn" data-act="att-pg" data-d="1" aria-label="Next notifications"${(attPg(list) + 1) * 3 >= count ? " disabled" : ""}>${I.down.replace("<svg", '<svg style="transform:rotate(-90deg)"')}</button></div>` : "") : '<button class="link" data-act="alerts">View all</button>') : ""}</div>${body}</section>`;
  }

  // ---------- All stores ----------
  const openAllCount = () => ALL.filter(s => closedN(s) === 0).length;
  // Sorting (All stores): one active column; asc -> desc -> none. Rows without a value ('—', 'No capacity') are always last, ties by store name.
  // Orders so far today / target (target = the forecast shown for the store).
  const ordersOf = (s, fc) => s.ord && fc === undefined ? s.ord : s.cap ? [Math.round((fc === undefined ? s.forecast : fc) * s.share), fc === undefined ? s.forecast : fc] : null;
  const earnNum = e => e == null ? null : e;
  const SORT_KEY = {
    mk: v => { const n = closedN(ALL[v.id]); return n === "all" ? 99 : n; },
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
  const SORT_I = { none: svg('<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>', 14), asc: svg('<path d="m6 15 6-6 6 6"/>', 14), desc: svg('<path d="m6 9 6 6 6-6"/>', 14) };
  const sortTh = (label, k) => { const st = S.sort.k === k ? S.sort.d : null; return `<th aria-sort="${st === "asc" ? "ascending" : st === "desc" ? "descending" : "none"}"><button class="th-sort ${st ? "on" : ""}" data-act="sort" data-k="${k}">${label}<span class="si" aria-hidden="true">${SORT_I[st || "none"]}</span></button></th>`; };
  function allStores(P) {
    noMkView = !!P.noMk; // only the "stores without marketplaces" route shows the "No marketplaces" badge; the other All stores screens show Open / Closed for N slots (Figma 12.22)
    const key = P.key, open = !(key === "collapsed" || key === "one-collapsed"), v = P.variant, withMk = !v || v === "o4";
    const act = activeAlerts(), list = key.startsWith("one") ? act.slice(0, 1) : key === "zero" ? [] : act;
    const rows = ALL.filter(s => matches(s) && (S.region === "All" || s.region === S.region) && (!S.mkOnly || closedN(s) !== 0)), totalN = rows.length, pages = Math.max(1, Math.ceil(totalN / S.per));
    if (S.page > pages) S.page = pages;
    const from = (S.page - 1) * S.per, shown = sortRows(rows.map(rowView)).slice(from, from + S.per), th = slowPrep();
    const tr = shown.map(s => {
      const p = s.cap ? pct(s.used, s.cap) : 0;
      return `<tr><td><button class="store-name" data-act="store" data-id="${s.id}">${s.name}</button><span class="sub">${s.sub}</span></td>${withMk ? `<td>${mkBadge(s)}</td>` : ""}
            <td>${s.cap ? `${s.used} of ${s.cap} · ${p}%${bar(p, true)}` : `<span class="sub" style="font-size:14px">No capacity</span>`}</td>
      <td>${s.forecast}<span class="sub ${s.vs >= 10 ? "warn" : ""}">${s.vs === null ? "No capacity" : `${signed(s.vs)}% capacity`}</span></td>
      <td class="${s.prep && s.prep >= th ? "pos" : ""}">${s.prep ? s.prep.toFixed(1) : "—"}</td><td>${s.cap ? (s.id === 2 ? "438 / 490" : ordersOf(s).join(" / ")) : "—"}</td></tr>`;
    }).join("");
    const cols = withMk ? [209, 148, 198, 149, 138, 158] : [250, 198, 149, 138, 158];
    const colg = `<colgroup>${cols.map(w => `<col style="width:${(w * 100 / cols.reduce((a, b) => a + b, 0)).toFixed(2)}%">`).join("")}</colgroup>`;
    const nc = cols.length;
    const empty = shown.length === 0 ? `<tr><td colspan="${nc}" class="empty" style="text-align:center;padding:32px">No stores match the filters</td></tr>` : "";
    const pg = pageItems(S.page, pages).map(n => n === "…" ? "…" : `<button class="pg ${S.page === n ? "on" : ""}" data-act="page" data-n="${n}" ${S.page === n ? 'aria-current="page"' : ""}>${n}</button>`).join(" ");
    const df = DAYF[S.day], uBase = Math.min(99, Math.round(LISTU * df * (S.service === "Collect" ? .85 : 1)));
    const dd = (i, f) => { if (!S.day) return D.kpisAll[i][2]; const h = D.hash("kpi" + S.day + i), n = (h % 9) - 3 || 1; return f ? signed(n * .5) : signed(n) + "%"; }; // other days: change against the same weekday last week
    const kp = [["Capacity use", uBase + "%", dd(0), 1], ["Forecast vs capacity", signed(LISTV + Math.round((df - 1) * 80)) + "%", dd(1), 1], ["Orders vs target", signed(-10 + Math.round((df - 1) * 40)) + "%", dd(2), 1], [D.kpisAll[4][0], Math.round(751 * df) + " orders", "", 1]];
    const oa = openAllCount(), heading = `<h5 id="st-h">${ALL.length} stores</h5>`
      + (v === "o4" ? `<span class="hd-note">Marketplaces open: ${oa} / ${ALL.length}</span>` : "")
      + (v === "o2" ? `<span class="hd-note">Stores open on</span><span class="chip-o">Glovo 240</span><span class="chip-o">Wolt 228</span><span class="chip-o">Bolt 219</span>` : "");
    const banner = v === "o5" ? `<div class="slim"><span>${oa} of ${ALL.length} stores open on all marketplaces · ${ALL.length - oa} closed on at least one</span><button class="link strong" data-act="show-closed" aria-pressed="${S.mkOnly}">${S.mkOnly ? "Show all" : "Show them"}</button></div>` : "";
    const attList = ["r6/main", "r20/thresholds", "r55/account-settings"].includes(P.r) ? list : list;
    const inner = (key === "zero" ? attention([], open, 0) : attention(attList, open, list.length)) + `
      <section class="card" aria-labelledby="st-h">
        <div class="st-title">${heading}</div>
        <div class="tools"><div class="search-row"><input class="input grow" data-k="q" placeholder="Search store name or ID" value="${S.qd !== undefined ? S.qd : S.q}" aria-label="Search store name or ID"><button type="button" class="icon-btn" data-act="search" aria-label="Search">${svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', 18)}</button></div>
          ${cityCombo()}
          <select class="select" data-k="service" aria-label="Service">${["All", "Fast delivery", "Same day", "Next day", "Collect"].map(x => `<option ${S.service === x ? "selected" : ""} value="${x}">Service: ${x}</option>`).join("")}</select></div>
        ${banner}
        <div class="tscroll"><table class="stores st2${withMk ? " has-mk" : ""}">${colg}<thead><tr>${sortTh("Store", "name")}${withMk ? sortTh("Marketplaces", "mk") : ""}${sortTh("Capacity use", "use")}${sortTh("Orders forecast", "fc")}${sortTh("Prep, min/item", "prep")}${sortTh("Orders vs target", "earn")}</tr></thead><tbody>${tr}${empty}</tbody></table></div>
        <div class="pager"><span>${shown.length ? `${from + 1}–${from + shown.length} of ${totalN}` : `0 of ${totalN}`}</span><div class="pager-r"><div class="pages"><button class="pg" data-act="page" data-n="${Math.max(1, S.page - 1)}" aria-label="Previous page" ${S.page === 1 ? "disabled" : ""}>${svg('<path d="m15 6-6 6 6 6"/>', 14)}</button>${pg}<button class="pg" data-act="page" data-n="${Math.min(pages, S.page + 1)}" aria-label="Next page" ${S.page === pages ? "disabled" : ""}>${svg('<path d="m9 6 6 6-6 6"/>', 14)}</button></div><span class="per">Per page <select class="select sm" data-k="per" aria-label="Per page"><option ${S.per === 10 ? "selected" : ""}>10</option><option ${S.per === 25 ? "selected" : ""}>25</option></select></span></div></div>
      </section>`;
    return shell(inner, "Capacity overview", `<label for="period" class="sr-only">Date</label>${periodSelect()}${gearBtn("Account settings")}`, kp);
  }

  // ---------- Store detail ----------
  let curSlots = [];
  const CHART_PAGE = 10;
  function chartBlock(m, expanded, variant) {
    const sfx = curP && curP.drawer === "timeslot" ? " · 08–14" : ""; // Figma 563:31268 shows the period in the collapsed chips behind the drawer
    const sl = m.slots, n = sl.length, pages = Math.max(1, Math.ceil(n / CHART_PAGE));
    S.cp = Math.min(Math.max(0, S.cp || 0), pages - 1);
    const off = S.cp * CHART_PAGE, vis = sl.slice(off, off + CHART_PAGE), max = Math.max(1, ...sl.map(s => Math.max(s.cap, s.fc, s.com))), wide = Math.max(560, vis.length * 84);
    curSlots = sl;
    const cols = vis.map((s, j) => { const i = off + j; return `<div class="col ${S.hl === i ? "hl" : ""}" data-i="${i}" tabindex="0" aria-label="${s.r}: capacity ${s.cap}, forecast ${s.fc}, committed ${s.com}"><i class="c" style="height:${s.cap / max * 70}px"></i><i class="f" style="height:${s.fc / max * 70}px"></i><i class="m" style="height:${s.com / max * 70}px"></i></div>`; }).join("");
    const ttl = "Capacity vs. forecast" + (variant ? " \u00b7 08\u201314" : "");
    const pager = expanded && pages > 1 ? `<div class="cpager" role="group" aria-label="Chart pages"><button type="button" class="cp-b" data-act="chart-page" data-d="-1" aria-label="Previous time slots" ${S.cp === 0 ? "disabled" : ""}>${svg('<path d="m15 6-6 6 6 6"/>', 16)}</button><span class="cp-l" aria-live="polite">${vis[0].r.split("\u2013")[0]}\u2013${vis[vis.length - 1].r.split("\u2013")[1]} \u00b7 ${off + 1}\u2013${off + vis.length} of ${n}</span><button type="button" class="cp-b" data-act="chart-page" data-d="1" aria-label="Next time slots" ${S.cp === pages - 1 ? "disabled" : ""}>${svg('<path d="m9 6 6 6-6 6"/>', 16)}</button></div>` : "";
    return `<section class="card ${expanded ? "" : "cc"}" aria-labelledby="ch-h"><div class="chart-head"><div class="ch-l"><button class="toggle" data-act="chart-toggle" aria-expanded="${expanded}">${expanded ? I.down : I.right}<h5 id="ch-h">${ttl}</h5></button>${pager}</div>
      <div class="chips"><span><span class="sw cap"></span>Capacity${sfx} <b>${m.capT}</b></span><span><span class="sw fc"></span>Forecast${sfx} <b>${m.fcT}</b></span><span class="com-chip"><span class="sw com"></span>Committed${sfx} <b>${m.comT} \u00b7 ${m.comPct}%</b></span></div></div>
      ${expanded ? `<div class="chart-scroll"><div class="chart" style="min-width:${wide}px">${cols}</div><div class="x-labels" style="min-width:${wide}px">${vis.map(s => `<span>${s.r}</span>`).join("")}</div></div>` : ""}</section>`;
  }
  const svcSeg = m => `<div class="seg" role="group" aria-label="Service"><button class="${m.collect ? "" : "on"}" aria-pressed="${!m.collect}" data-act="svc" data-v="All">Delivery</button><button class="${m.collect ? "on" : ""}" aria-pressed="${m.collect}" data-act="svc" data-v="Collect">Collect</button></div>`;
  const mkCell = (s, collect) => noMkView ? "" : collect ? "—" : slotClosed(s) ? '<span class="badge sm b-red">Closed</span>' : '<span class="badge sm b-green">Open</span>';
  const pctS = (a, b) => { const q = (a - b) * 100 / b, p = Math.sign(q) * Math.round(Math.abs(q)); return (p > 0 ? "+" : p < 0 ? "\u2212" : "") + Math.abs(p) + "%"; };
  const fcNote = s => { const d = pctS(s.fc, s.cap), over = s.fc > s.cap; return `<span class="sub${over ? " over" : ""}">${d} ${over ? "extra" : "capacity"}</span>`; };
  function storeTable(m, variant) {
    const id = m.id, noMk = noMkView || m.collect, ncol = (noMk ? 7 : 8) - (m.collect ? 1 : 0), val = (s, i, kind) => !s.cap && !s.locked ? "0" : `<button type="button" class="timeslot val" data-act="edit-cap" data-kind="${kind}" data-i="${i}" aria-haspopup="dialog" aria-label="${capName(kind, m.collect)} ${kind === "dp" ? s.lim : s.cap}, ${s.r}. Edit">${kind === "dp" ? s.lim : s.cap}</button>`, slotRow = (s, i) => {
      const used = s.used ?? s.cap - s.av, p = pct(used, s.cap);
      return `<tr${s.cap ? "" : ' class="locked"'}><td><button class="timeslot" data-act="timeslot" data-i="${i}">${range(s.r)}</button></td>${noMk ? "" : `<td>${mkCell(s, m.collect)}</td>`}<td>${s.cap ? `<span class="ofc">${s.fc}${fcNote(s)}</span>` : "—"}</td><td>${val(s, i, "fp")}</td><td>${s.cap ? `<span class="cu">${used} of ${s.cap} · ${p}%${bar(p)}</span>` : "—"}</td><td>${s.com}</td><td>${s.av}</td>${m.collect ? "" : `<td>${val(s, i, "dp")}</td>`}</tr>`;
    };
    let rows = "";
    shiftsOf(m).forEach((g, si) => {
      const open = S.so[g.n] !== false;
      rows += `<tr class="band"><td colspan="${ncol}"><button class="shift-t" data-act="sgrp" data-s="${g.n}" aria-expanded="${open}" aria-label="${g.n}, ${g.r}">${open ? I.down : I.right}<span><span class="sn">${g.n}</span><span class="sub">${g.r}</span></span></button></td></tr>`;
      if (open) rows += m.slots.map((s, i) => [s, i]).slice(g.from, g.to).map(([s, i]) => slotRow(s, i)).join("");
    });
    const mkRow = variant === "a" ? `<div class="mk-row"><span class="mk-l">Marketplaces</span><span class="mk-i"><b>Glovo</b><span class="badge b-green">Open</span></span><span class="mk-i"><b>Wolt</b><span class="badge b-orange">Partial</span></span><span class="mk-i"><b>Bolt</b><span class="badge b-red">Closed</span></span></div>` : "";
    return `<section class="card sd" aria-labelledby="tb-h"><h2 id="tb-h" class="sr-only">Time slots · ${m.st.name}</h2>${mkRow}
      <div class="tscroll"><table class="t-slots${m.collect ? " tc" : ""}"${!m.collect && !noMk ? ' style="min-width:1000px"' : ""}>${m.collect ? `<colgroup>${[16.66, 16.67, 16.67, 16.67, 16.67, 16.66].map(w => `<col style="width:${w}%">`).join("")}</colgroup>` : noMk ? `<colgroup>${[12, 13.4, 15.4, 17.6, 14.4, 13.2, 14].map(w => `<col style="width:${w}%">`).join("")}</colgroup>` : `<colgroup>${[11.3, 10.6, 12.5, 14.9, 13.4, 13.4, 12.4, 11.5].map(w => `<col style="width:${w}%">`).join("")}</colgroup>`}<thead><tr><th>Time slot</th>${noMk ? "" : "<th>Marketplaces</th>"}<th>Orders forecast</th><th>Fulfilment capacity</th><th>Capacity use</th><th>Committed orders</th><th>Available orders</th>${m.collect ? "" : `<th class="th-tip" tabindex="0" aria-describedby="dc-tip">Delivery limit<span class="tip" role="tooltip" id="dc-tip">Click a value to edit</span></th>`}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }
  const mkStatusCard = m => `<section class="card" aria-labelledby="ms-h"><h5 id="ms-h" class="ms-t">Marketplace status · ${m.st.name}</h5><div class="ms-grid">${[["Glovo", "Open", "green", 3], ["Wolt", "Partial", "orange", 3], ["Bolt", "Closed", "red", 0]].map(([n, l, c, k]) => `<div class="ms-c"><div><b>${n}</b> <span class="badge b-${c}">${l}</span></div><span class="sub">${k} of 6 slots open</span></div>`).join("")}</div></section>`;
  function storeDetail(P) {
    noMkView = !!P.noMk || NOMK.includes(P.id); // a store without marketplaces looks the same however it is opened
    const m = buildModel(P.id), expanded = (P.chart || S.chart) === "expanded", al = storeAlerts(m), v = P.variant;
    const controls = `${svcSeg(m)}<label for="period" class="sr-only">Date</label>${periodSelect()}${gearBtn("Store settings")}`;
    crumbHtml = `<nav class="crumbs" aria-label="Breadcrumb"><button type="button" class="link" data-act="all-stores">&lt; All stores</button></nav><span class="top-kind">${subOf(m.st).split(" · ").filter((x, i) => i > 0).join(" · ")}</span>`;
    const out = shell((attention(al.list, S.attOpenStore, al.count, m.id)) + chartBlock(m, expanded, !!v) + (v === "b" ? mkStatusCard(m) : "") + storeTable(m, v), `${m.st.sub.split(" · ")[0]}, ${m.st.name}`, controls, m.kpis, "capacity", "sp");
    crumbHtml = ""; return out;
  }

  // Store search (combobox): type to filter by name, region or type; pick with click, Enter or arrow keys.
  const fold = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const storeItems = q => { const f = fold(q.trim()); const all = [{ id: "__all", name: "All stores", sub: "" }].concat(ALL.map(s => ({ id: String(s.id), name: s.name, sub: s.sub }))); return (f ? all.filter(x => fold(x.name + " " + x.sub).includes(f)) : all).slice(0, 40); };
  const storeLis = (q, act) => { const it = storeItems(q); return it.length ? it.map((x, i) => `<li role="option" id="store-o${i}" data-val="${x.id}" aria-selected="${i === act}" class="${i === act ? "act" : ""}"><span>${x.name}</span>${x.sub ? `<small>${x.sub}</small>` : ""}</li>`).join("") : `<li class="none" role="presentation">No stores found</li>`; };
  // City/town filter (combobox): search field + dropdown, same pattern as the Store search. Options: All + every city/town in D.regions.
  const cityLabel = v => "City/town: " + v;
  const cityLis = (q, act) => { const f = fold(q.trim()), it = D.regions.filter(x => !f || fold(x).includes(f)); return it.length ? it.map((x, i) => `<li role="option" id="city-o${i}" data-val="${x}" aria-selected="${x === S.region}" class="${i === act ? "act" : ""}"><span>${x}</span></li>`).join("") : `<li class="none" role="presentation">No cities or towns found</li>`; };
  const cityCombo = () => `<div class="combo city" data-city><input class="select city-in" role="combobox" aria-expanded="false" aria-controls="city-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" aria-label="City/town" value="${cityLabel(S.region)}"><ul id="city-list" role="listbox" aria-label="Cities and towns" hidden></ul></div>`;
  const storeCombo = id => `<div class="combo" data-combo="${id}"><svg class="combo-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="store" class="select wide combo-in" role="combobox" aria-expanded="false" aria-controls="store-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Search store name or ID" aria-label="Store" value="${ALL[id].name}, ${ALL[id].sub.split(" · ")[0]}"><ul id="store-list" role="listbox" aria-label="Stores" hidden></ul></div>`;

  function pageItems(cur, n) {
    if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1);
    if (cur <= 4) return [1, 2, 3, 4, 5, "…", n];
    if (cur >= n - 3) return [1, "…", n - 4, n - 3, n - 2, n - 1, n];
    return [1, "…", cur - 1, cur, cur + 1, "…", n];
  }

  // ---------- placeholder pages (orders / picking / couriers) ----------

  // ---------- placeholder pages ----------
  const CHANNELS = ["Fast delivery", "Same day", "Next day", "Collect", "Wolt", "Glovo", "Bolt"];
  const NAMES = ["Andrei Popa", "Maria Ionescu", "Mihai Radu", "Elena Dumitru", "Alex Stan", "Ioana Marin", "Vlad Georgescu", "Ana Barbu", "Radu Matei", "Cristina Lungu", "Daniel Neagu", "Laura Preda", "Bogdan Toma", "Sorina Dinu"];
  const pick = (R, a) => a[Math.floor(R() * a.length)];
  const openStores = ALL.filter(s => s.cap);
  const stBadge = s => `<span class="badge ${/Delivered|Ready|Active|On shift|Handed over/.test(s) ? "b-green" : /Late|Delayed|Waiting/.test(s) ? "b-red" : "b-orange"}">${s}</span>`;
  const storeLink = id => `<button class="store-name" data-act="store" data-id="${id}">${ALL[id].name}</button>`;
  function ordersPage() {
    const R = D.rng(4242), df = DAYF[S.day];
    const rows = Array.from({ length: 48 }, (_, i) => { const st = pick(R, openStores), ch = pick(R, CHANNELS), status = pick(R, ["Picking", "Picking", "Ready", "On route", "On route", "Delivered", "Delivered", "Delivered", "Late"]); return { n: 52000 + i * 7, st, ch, slot: HOURS[Math.floor(R() * 6)].replace("–", " – "), items: 3 + Math.floor(R() * 33), status, val: Math.round((45 + R() * 575) * df) }; });
    const f = S.ordFilter, list = rows.filter(r => f === "All" || r.status === f), cnt = s => rows.filter(r => r.status === s).length;
    const kp = [["Open orders", String(rows.filter(r => r.status !== "Delivered").length * 4), "+6%", 1], ["Late orders", String(cnt("Late") * 2), "+2", 0], ["Avg. delivery time", Math.round(41 / df) + " min", "−1 min", 1], ["Cancelled today", String(Math.round(9 * df)), "+1", 0]];
    const inner = ph + `<section class="card"><h5 style="margin-bottom:12px">Orders</h5><div class="pills" role="group" aria-label="Status">${["All", "Picking", "Ready", "On route", "Delivered", "Late"].map(k => `<button class="pill ${f === k ? "on" : ""}" aria-pressed="${f === k}" data-act="ofilter" data-k="${k}">${k}${k === "All" ? "" : " · " + cnt(k)}</button>`).join("")}</div>
      <div class="tscroll"><table><thead><tr><th>Order</th><th>Store</th><th>Channel</th><th>Time slot</th><th>Items</th><th>Status</th><th>Value, ${D.cur}</th></tr></thead><tbody>${list.slice(0, 15).map(r => `<tr><td>#${r.n}</td><td>${storeLink(r.st.id)}</td><td>${r.ch}</td><td>${r.slot}</td><td>${r.items}</td><td>${stBadge(r.status)}</td><td>${r.val}</td></tr>`).join("")}</tbody></table></div>
      <div class="pager"><span>Showing ${Math.min(15, list.length)} of ${list.length}</span></div></section>`;
    return shell(inner, "Orders", `<label for="period">Date</label>${periodSelect()}`, kp, "orders");
  }
  function pickingPage() {
    const R = D.rng(5151), df = DAYF[S.day];
    const rows = Array.from({ length: 14 }, (_, i) => ({ name: NAMES[i], st: pick(R, openStores), zone: pick(R, ["Fresh", "Dry goods", "Frozen", "Beverages", "Household"]), orders: 1 + Math.floor(R() * 5), ph: Math.round((52 + R() * 60) * df), status: pick(R, ["Active", "Active", "Active", "Break", "Waiting"]) }));
    const kp = [["Active pickers", String(Math.round(131 * df)), "+8", 1], ["Items picked / hour", String(Math.round(84 * df)), "+3%", 1], ["Orders in progress", String(Math.round(212 * df)), "+12", 1], ["Picking accuracy", "98.4%", "−0.2%", 0]];
    const inner = ph + `<section class="card"><h5 style="margin-bottom:12px">Pickers on shift</h5><div class="tscroll"><table><thead><tr><th>Picker</th><th>Store</th><th>Zone</th><th>Orders</th><th>Items / hour</th><th>Status</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.name}</td><td>${storeLink(r.st.id)}</td><td>${r.zone}</td><td>${r.orders}</td><td>${r.ph}</td><td>${stBadge(r.status)}</td></tr>`).join("")}</tbody></table></div></section>`;
    return shell(inner, "In-store picking", `<label for="period">Date</label>${periodSelect()}`, kp, "picking");
  }
  function couriersPage() {
    const R = D.rng(6262), df = DAYF[S.day];
    const rows = Array.from({ length: 14 }, (_, i) => { const status = pick(R, ["On route", "On route", "At store", "Delayed", "Available"]); return { name: NAMES[13 - i], partner: pick(R, ["Own fleet", "Wolt", "Glovo", "Bolt"]), st: pick(R, openStores), status, eta: status === "Available" ? "—" : (4 + Math.floor(R() * 24)) + " min" }; });
    const kp = [["Active couriers", String(Math.round(318 * df)), "+14", 1], ["Avg. wait at store", Math.round(6 / df) + " min", "−1 min", 1], ["Orders on route", String(Math.round(204 * df)), "+9", 1], ["On-time rate", "93%", "−1%", 0]];
    const inner = ph + `<section class="card"><h5 style="margin-bottom:12px">Couriers</h5><div class="tscroll"><table><thead><tr><th>Courier</th><th>Partner</th><th>Store</th><th>Status</th><th>ETA</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.name}</td><td>${r.partner}</td><td>${storeLink(r.st.id)}</td><td>${stBadge(r.status === "Available" ? "Active" : r.status)}</td><td>${r.eta}</td></tr>`).join("")}</tbody></table></div></section>`;
    return shell(inner, "Couriers", `<label for="period">Date</label>${periodSelect()}`, kp, "couriers");
  }

  // ---------- drawers ----------
  const drawerShell = (title, body, footer, label, extraHeader) => `<div class="scrim" data-act="close"></div><aside class="drawer" tabindex="-1" role="dialog" aria-modal="true" aria-label="${label || title}"><header><h2>${title}</h2><span style="display:flex;gap:8px;align-items:center">${extraHeader || ""}<button class="xbtn" data-act="close" aria-label="Close">${I.x}</button></span></header>${body}${footer || ""}</aside>`;
  const savedAlert = (title, msg, extra) => `<div class="alert-box green saved" role="status"><svg class="al-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg><div><b>${title}</b><p>${msg}</p>${extra || ""}</div></div>`;

  // Notifications drawer ("Needs attention") with a Settings button (opens Notification settings)
  const GRP = [["high", "Critical"], ["med", "Warning"], ["low", "Low"]];
  function alertsDrawer() {
    const act = activeAlerts(), list = act.filter(a => S.alertFilter === "all" || a.type === S.alertFilter), groups = storeGroups(list);
    const sec = groups.map(x => grpRow(x, true)).join("");
    return drawerShell(alertCount(act), `<div class="body ad-notif"><div class="pills" role="group" aria-label="Notification type">${D.alertTypes.map(([k, l]) => `<button class="pill ${S.alertFilter === k ? "on" : ""}" aria-pressed="${S.alertFilter === k}" data-act="afilter" data-k="${k}">${S.alertFilter === k ? svg('<path d="m5 12 5 5 9-10"/>', 14, 2.5) : ""}${l} ${k === "all" ? act.length : act.filter(a => a.type === k).length}</button>`).join("")}</div>
      ${sec || '<p class="empty">No notifications of this type</p>'}</div>`,
      "", "Needs attention", `<button class="settings-btn ns-btn" data-act="notif-settings">${I.gear}<span>Settings</span></button>`);
  }

  // All stores: Review in the notifications drawer opens this store's alerts, clicked issue first
  function storeAlertsSas() {
    const groups = storeGroups(activeAlerts()), g = groups.find(x => x.name === (S.sas || "Bd. Timișoara 26")) || groups[0];
    if (!g) return drawerShell("Store alerts", '<div class="body"><p class="empty">No notifications right now</p></div>');
    const id = idByName(g.name), city = id >= 0 ? ALL[id].sub : g.top.s.split(" · ").slice(1).join(" · ");
    const items = g.items;
    const icn = p => p === "info" ? svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', 14, 2) : prioIcon[p];
    return drawerShell("Store alerts · " + items.length, `<div class="body sas"><div class="nc"><div class="nc-h"><div><b>${g.name}</b><span class="st-txt">${city}</span></div></div><ul class="nc-l">${items.map(a => `<li><span class="nic ${a.p}" aria-hidden="true">${icn(a.p)}</span><span>${a.t}</span></li>`).join("")}</ul></div></div>`, "", "Store alerts · " + g.name);
  }

  // Store page: "View all" opens this store's notifications only (no other stores)
  function storeAlertsDrawer(P) {
    const m = buildModel(P.id), al = storeAlerts(m);
    return drawerShell(alertsOnly(al.count), `<div class="body">${al.list.map(a0 => { const a = a0.a === "Manage" ? Object.assign({}, a0, { a: "Review" }) : a0; return `<div class="alert-row"><span class="ico ${a.p}">${prioIcon[a.p]}</span><div class="txt"><b>${a.t}</b></div></div>`; }).join("") || '<p class="empty">No notifications right now</p>'}</div>`,
      "", "Needs attention · " + m.st.name);
  }

  // Settings side panel: Account settings (Capacity + Notifications), Notification settings (Notifications only), Store settings
  const isTime = v => /^([01]?\d|2[0-3]):[0-5]\d$/.test(String(v).trim());
  const thErr = (v, i) => { const u = D.thresholds[i][2]; if (u === "time") return !isTime(v); return badNum(v) || (u === "min/item" ? +String(v).replace(",", ".") > 10 : (!/^\d+$/.test(String(v).trim()) || +v > 1000)); };
  const limShow = v => /^\d+$/.test(String(v).trim()) && +v <= 100 ? String(100 - +v) : v; // Settings show the closing level (80), the model keeps the protected share (20)
  const protBad = v => !/^\d+$/.test(String(v).trim()) || +v > 100;
  function notifSection(st, desc, noHead) {
    return `${noHead ? "" : '<h6 class="sec">Notifications</h6>'}<p class="desc" style="margin-bottom:16px">${desc || "Manage active notifications, trigger thresholds and priority levels."}</p>
      <div class="th-row th-h"><span>Notification type</span><span>Threshold</span><span>Priority</span><span class="r">Show</span></div>
      ${D.thresholds.map((t, i) => { const off = !st.shw[i], bad = !off && thErr(st.th[i], i);
        return `<div class="th-row ${off ? "off" : ""}"><div><span class="lbl">${t[0]}</span><span class="sub">${t[4]}</span>${t[0] === "Slow preparation" ? '<button class="link strong" data-act="restrict">Restrict orders</button>' : ""}</div><span class="ctl"><input ${numAttr("th:" + i, st.th[i], bad, t[0] + " threshold, " + t[2])} ${t[2] === "min/item" ? 'data-step=".1"' : ""} ${off ? "disabled" : ""}>${bad ? `<span class="err-msg" id="err-th-${i}">${t[2] === "min/item" ? "Enter up to 10" : t[2] === "time" ? "Use HH:MM" : "Whole number"}</span>` : ""}</span><select class="select" data-k="thp:${i}" aria-label="${t[0]} priority" ${off ? "disabled" : ""}>${["High", "Medium", "Low"].map(p => `<option ${st.thp[i] === p ? "selected" : ""}>${p}</option>`).join("")}</select><button class="switch" role="switch" aria-checked="${!off}" aria-label="Show ${t[0]} notifications" data-act="th-show" data-i="${i}"></button></div>`; }).join("")}`;
  }
  function settingsDrawer(P) {
    const st = S.st, acc = P.drawer === "account", dirty = JSON.stringify(st) !== S.setBase;
    const bad = protBad(st.prot) || st.th.some((v, i) => st.shw[i] && thErr(v, i));
    const pBad = protBad(st.prot), pChanged = !pBad && +st.prot !== +S.app.prot;
    const live = pChanged ? impactText(thImpact(+S.app.prot, +st.prot)) : "";
    const cap = acc ? `<h6 class="sec first">Capacity</h6><div class="cap-row pt"><div id="pt-l"><span class="lbl">Marketplace closing threshold, %</span><span class="sub">Marketplaces close when more than this share of capacity is used.</span></div><span class="ctl"><input ${numAttr("prot", limShow(st.prot), pBad, "Marketplace closing threshold, %")} aria-describedby="pt-l pt-meta">${pBad ? '<span class="err-msg">Enter 0–100</span>' : ""}</span></div><div class="pt-meta" id="pt-meta"><span class="pt-live" role="status" aria-live="polite">${live}</span></div>` : "";
    const store = P.drawer === "snotif", title = acc ? "Account settings · All your stores" : store ? "Notification settings · " + ALL[P.id].name : "Notification settings · All your stores";
    return drawerShell(title, `<div class="body set-body">${cap}${notifSection(st, store ? "Override the account notification settings for this store only." : "", !acc)}</div>`,
      `<footer class="actions"><button class="btn" data-act="close">Cancel</button><button class="btn filled" data-act="save-settings" ${dirty && !bad ? "" : "disabled"}>Save changes</button></footer>`);
  }
  function storeSettingsDrawer(P) {
    const ss = S.ss, nm = NOMK.includes(P.id), dirty = JSON.stringify(ss) !== S.ssBase, b1 = (!/^\d+$/.test(String(ss.lim).trim()) || +ss.lim > 100), b2 = badNum(ss.norm) || +ss.norm.replace(",", ".") > 10;
    return drawerShell("Settings", `<div class="body set-body ss-body"><div class="st-head" style="margin-top:0"><div><h3>${ALL[P.id].name}</h3><span class="sub">${subOf(ALL[P.id])}</span></div></div>
      <h6 class="sec first">Capacity</h6><div class="cap-row"><div><label class="lbl" for="ss-l">Marketplace closing threshold, %</label><span class="sub">Marketplaces close when more than this share of capacity is used.</span></div><span class="ctl"><input id="ss-l" ${numAttr("ss:lim", ss.lim, b1, "Marketplace closing threshold, %")}>${b1 ? '<span class="err-msg" id="err-ss-lim">Enter 0–100</span>' : ""}</span></div>
      <h6 class="sec">Norms</h6><div class="cap-row"><div><label class="lbl" for="ss-n">Prep time norm, min/item</label><span class="sub">Account default: ${D.account.norm}</span></div><span class="ctl"><input id="ss-n" ${numAttr("ss:norm", ss.norm, b2, "Prep time norm, min/item")} data-step=".1">${b2 ? '<span class="err-msg">Enter up to 10</span>' : ""}</span></div></div>`,
      `<footer class="actions"><button class="btn" data-act="close">Cancel</button><button class="btn filled" data-act="save-store-settings" ${dirty && !b1 && !b2 ? "" : "disabled"}>Save changes</button></footer>`);
  }

  const numAttr = (k, v, bad, label) => `class="input num ${bad ? "err" : ""}" data-k="${k}" inputmode="decimal" value="${v}" aria-label="${label}" ${bad ? `aria-invalid="true" aria-describedby="err-${k.replace(/\W/g, "-")}"` : ""}`;
  const numOf = v => parseFloat(String(v).replace(",", "."));
  const badInt = (v, i) => i != null && D.thresholds[i] && D.thresholds[i][2] === "time" ? !isTime(v) : badNum(v) || (i != null && D.thresholds[i] && D.thresholds[i][2] === "min/item" ? +String(v).replace(",", ".") > 10 : (!/^\d+$/.test(String(v).trim()) || +v > 1000));
  const badNum = v => { v = String(v).trim().replace(",", "."); return v === "" || isNaN(+v) || +v < 0; };
  function restrictDrawer() {
    const dirty = JSON.stringify([S.rsOn, S.rsResume]) !== S.rsBase, bad = badNum(S.rsResume);
    const info = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
    return drawerShell("Order restriction", `<div class="body rs-body"><p class="desc">Restrict new orders automatically when prep time is above the limit and a backlog builds, instead of letting the queue snowball.</p>
      ${S.resumed ? `<div class="alert-box blue" role="status" style="margin:0 0 20px"><span>Orders resumed</span></div>` : `<div class="rs-box" role="status"><span class="ic">${info}</span><div><b>Orders restricted</b><span>Prep time is above the limit and a backlog is building.</span></div></div>`}
      <div class="set-row"><div id="rs-l"><span class="lbl">Restrict new orders automatically</span><span class="sub">Applies while the backlog is above the limit</span></div><button class="switch" role="switch" aria-checked="${S.rsOn}" aria-labelledby="rs-l" data-act="rs-toggle"></button></div>
      <div class="set-row"><div><label class="lbl" for="rs-r">Resume when queue is under</label><span class="sub">Queue size (orders)</span>${bad ? '<span class="err-msg">Enter a valid value</span>' : ""}</div><input id="rs-r" ${numAttr("rs:resume", S.rsResume, bad, "Resume when queue is under")} ${S.rsOn ? "" : "disabled"}></div>
      <div class="set-row"><div><span class="lbl">Manual override</span><span class="sub">Resume orders now, ignoring the rule</span></div><button class="btn outline" data-act="resume-now">Resume orders now</button></div></div>`,
      `<footer class="actions"><button class="btn" data-act="close">Cancel</button><button class="btn filled" data-act="save-rs" ${dirty && !bad ? "" : "disabled"}>Save changes</button></footer>`);
  }

  // Set FTE drawer: ONE FTE value per shift per day, steps of 0.5, no maximum per day.
  function fteDrawer(P) {
    const sh = SHIFTS[P.shift], week = shiftWeek(P.id, P.shift), K = perFte(P.id), saved = P.fstate === "saved";
    const ok = S.fte.map(validFte), invalid = ok.some(x => !x), dirty = JSON.stringify(S.fte) !== S.fteBase;
    const over = [];
    const rows = D.week.map((d, i) => { const v = ok[i] ? numOf(S.fte[i]) : null, cap = v === null ? null : Math.round(v * K), fc = week[i].fc, ob = cap !== null && fc > cap;
      if (ob) over.push({ d, n: fc - cap });
      return `<div class="fte-row ${ob ? "over" : ""} "><span class="day">${d}</span><span><input ${numAttr("fte:" + i, S.fte[i], !ok[i], "FTE on " + d)} data-step=".5"${ob ? ' aria-describedby="warn-fte-'+i+'"' : ""}>${ok[i] ? "" : `<span class="err-msg" id="err-fte-${i}">${String(S.fte[i]).trim() === "" ? "Enter FTE, 0–30 in steps of 0.5" : "Enter 0–30 in steps of 0.5"}</span>`}</span><span class="calc">${cap === null ? "—" : `${v.toFixed(1)} × ${K} = ${cap}`}</span>${ob ? `<span class="ov-msg" id="warn-fte-${i}">Overbooked by ${fc - cap} orders (forecast ${fc} vs capacity ${cap}).</span>` : ""}</div>`; }).join("");
    return drawerShell("Set pickers (FTE)", `${saved ? savedAlert("Changes saved", "FTE updated. Capacity recalculated.") : ""}<div class="body"><h3 class="sft">${sh.n} · ${sh.ch}</h3>
      <p class="desc">Enter FTE for this shift for the next 7 days, starting today. Slot capacity in the store view is planned per slot and can differ.</p>
      <div class="fte-row fte-h"><span>Day</span><span>FTE</span><span>Est. capacity</span></div>${rows}</div>`,
      `<footer class="actions">${invalid ? '<span class="save-why" role="status">Fix the days marked in red to save.</span>' : ""}<button class="btn" data-act="close">${saved ? "Close" : "Cancel"}</button><button class="btn filled" data-act="save-fte" ${dirty && !invalid ? "" : "disabled"}>Save changes</button></footer>`);
  }

  // Time slot details drawer: five order counts (no percentages), committed-by-type breakdown. No FTE card, no picking block.
  const SHIFTS3 = [{ n: "Shift A", r: "08:00 – 12:00", from: 0, to: 8 }, { n: "Shift B", r: "12:00 – 16:00", from: 8, to: 16 }, { n: "Shift C", r: "16:00 – 18:00", from: 16, to: 20 }];
  const shiftsOf = m => m.slots.length === 16 ? [{ n: "Shift A", r: "08:00 – 12:00", from: 0, to: 8 }, { n: "Shift B", r: "12:00 – 16:00", from: 8, to: 16 }] : SHIFTS;
  const slotShiftName = i => (S.half ? SHIFTS3.find(g => i >= g.from && i < g.to) || SHIFTS3[1] : i < 4 ? SHIFTS[0] : SHIFTS[1]).n;
  function timeslotDrawer(P) {
    const m = buildModel(P.id), idx = Math.min(P.slot, m.slots.length - 1), s = m.slots[idx], collect = m.collect;
    S.tab = "Capacity"; // tabs removed: the drawer shows the capacity view only
    const R = D.rng(D.hash(P.id + "ts" + P.slot + S.day + S.service));
    const tabs = [["Capacity", "Capacity"], ["Resources", "Resources"], ["Orders", `Orders (${s.com})`]];
    const noMk = !!P.noMk || NOMK.includes(P.id), ownO = noMk ? Object.assign({}, s.internal, { [Object.keys(s.internal)[0] || "Same day"]: (s.internal[Object.keys(s.internal)[0]] || 0) + total(s.market) }) : s.internal, mkO = noMk ? {} : s.market;
    const intT = total(ownO), mkT = total(mkO), tot = Math.max(1, intT + mkT), ip = Math.round(intT / tot * 100), mp = collect || !mkT ? 0 : 100 - ip;
    const util = pct(s.used ?? s.cap - s.av, s.cap);
    // Orders forecast on service level: one service at a time (Delivery / Collect), same figures as the slot's forecast
    const fcService = (s) => {
      if (collect) return "";
      const w = noMk ? { "Same day": 1 } : { "Same day": 43, Wolt: 17, Bolt: 6, Glovo: 6 }, keys = Object.keys(w), ws = keys.reduce((a, k) => a + w[k], 0);
      const raw = keys.map(k => s.fc * w[k] / ws), fl = raw.map(Math.floor); let left = s.fc - fl.reduce((a, b) => a + b, 0);
      raw.map((r, i) => [r - fl[i], i]).sort((x, y) => y[0] - x[0]).forEach(([, i]) => { if (left > 0) { fl[i]++; left--; } });
      return `<div class="ts-card"><div class="ts-hd"><h6>${noMk ? "Orders forecast by service" : "Orders forecast"}</h6></div>${keys.map((n, i) => `<div class="ts-row${i % 2 ? " z" : ""}"><span>${n}</span><b>${fl[i]}</b></div>`).join("")}</div>`;
    };
    const group = (color, label, o) => `<h6 class="ts-grp"><i style="background:${color}"></i>${label} (${total(o)})</h6>${Object.entries(o).map(([n, v], i) => `<div class="ts-row${i % 2 ? " z" : ""}"><span>${n}</span><b>${v}</b></div>`).join("") || '<div class="ts-row"><span>No orders</span><b>0</b></div>'}`;
    let body;
    if (S.tab === "Capacity") body = `<div class="ts-sum"><div class="ts-head"><b>${s.cap ? util + "%" : "—"}</b><span>Capacity use</span></div>
        <div class="ts-leg">${[["sq tot", "Total capacity (Orders)", s.cap], ["sq com", "Committed", s.com], ["sq av", "Available", s.av], ["sq fc", "Forecast", s.fc]].map(([c, l, v], i) => `<div${i % 2 ? ' class="z"' : ""}><span>${l.replace("\u0001", "")}</span><b>${v}</b></div>`).join("")}</div></div>
      ${collect ? "" : `<div class="ts-card"><h6>Orders committed by type</h6>${s.com ? `<div class="ts-split" role="img" aria-label="Internal ${collect ? 100 : ip} percent"><span style="width:${collect ? 100 : ip}%;background:var(--internal)">${collect ? 100 : ip}%</span>${mp ? `<span style="width:${mp}%;background:#c65200">${mp}%</span>` : ""}</div>` : '<p class="sub" style="margin:8px 0">No committed orders in this time slot</p>'}
        ${s.com ? group("var(--internal)", collect ? "Collect" : "Internal", ownO) + (collect || noMk ? "" : group("#c65200", "Marketplace", mkO)) : ""}${!collect && !noMk && s.cap > 0 && slotClosed(s) ? `<div class="ts-alert" role="status"><svg class="al-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/></svg><div><b>Marketplaces closed at ${mkLimit()}% full</b><p><button type="button" class="link sm" data-act="account-settings">Update threshold</button></p></div></div>` : ""}</div>`}
      ${s.cap && s.fc ? fcService(s) : ""}`;
    else if (S.tab === "Resources") {
      const fte = shiftToday(P.id, idx < 4 ? 0 : 1), need = Math.max(1, Math.ceil(s.com / 40)), short = s.cap ? Math.max(0, Math.ceil(need - fte * 2)) : 0;
      const roles = ["Picker", "Picker", "Packer", "Shift lead"], ppl = Array.from({ length: Math.round(fte * 2) }, (_, i) => ({ n: NAMES[(D.hash(P.id) + i * 3) % NAMES.length], role: roles[i % 4], load: Math.round(55 + R() * 45) }));
      body = `<div class="ts-stats"><div><span>${slotShiftName(idx)} pickers (FTE)</span><b>${f1(fte)}</b></div><div><span>Needed</span><b>${need}</b></div><div><span>Orders / picker</span><b>${ppl.length ? (s.com / ppl.length).toFixed(1) : "—"}</b></div></div>
        ${short ? `<div class="alert-box red" style="margin:0 0 12px" role="status"><span>Short by ${short} ${short === 1 ? "picker" : "pickers"} for this time slot</span></div>` : ""}
        <div class="ts-card"><h6>Team on this time slot</h6>${ppl.map(p => `<div class="ts-row" style="align-items:center;gap:12px"><span style="flex:1">${p.n}<span class="sub">${p.role}</span></span><span style="width:110px">${bar(p.load)}</span><b style="width:40px;text-align:right">${p.load}%</b></div>`).join("") || '<div class="ts-row"><span>No pickers scheduled</span></div>'}</div>`;
    } else if (S.tab === "Orders") {
      const chans = Object.entries(Object.assign({}, s.internal, s.market)).flatMap(([c, n]) => Array(n).fill(c)), n = Math.min(12, chans.length);
      const states = collect ? ["Ready for pickup", "Picking", "Waiting"] : ["Handed over", "Ready", "Picking", "Waiting"];
      const rows = Array.from({ length: n }, (_, i) => ({ id: 61000 + (D.hash(P.id + "o" + i) % 9000), ch: chans[Math.floor(i * chans.length / Math.max(1, n))], it: 4 + Math.floor(R() * 28), st: states[Math.min(states.length - 1, Math.floor(i * states.length / Math.max(1, n)))] }));
      body = `<div class="ts-card"><h6>Orders in this time slot</h6>${rows.map(r => `<div class="ts-row" style="align-items:center"><span>#${r.id}<span class="sub">${r.ch} · ${r.it} items</span></span>${stBadge(r.st === "Ready for pickup" ? "Ready" : r.st)}</div>`).join("") || '<div class="ts-row"><span>No orders yet</span></div>'}${chans.length > n ? `<div class="ts-row"><span class="sub">Showing ${n} of ${chans.length}</span></div>` : ""}</div>`;
    }
    return drawerShell("Time slot details: " + s.r, `<div class="body">${body}</div>`, `<footer class="actions"><button class="btn" data-act="close">Close</button></footer>`, "Time slot details");
  }

  // ---------- sign in ----------
  function signin(state) {
    const val = state === "validation", be = state === "error", em = (val ? "" : "manager.store@stoa.io"), pwv = val ? "" : "password",
      ferr = id => val ? `<span class="err-msg si-err" id="err-${id}">Required field</span>` : "", fa = id => val ? ` class="input md err" aria-invalid="true" aria-describedby="err-${id}"` : ' class="input md"';
    const tick = svg('<path d="m5 12 5 5 9-10"/>', 14, 2.5);
    return `<div class="signin"><aside class="si-left"><div class="si-logo">${logo(51, "on-dark")}</div>
      <div class="si-copy"><h1>Run your store's day from one place.</h1><p>Capacity, orders and picking for every time slot.</p><ul>${["See free capacity and the forecast for each time slot", "Follow orders from picking to pickup", "Open or close time slots and marketplaces when the day changes"].map(t => `<li><span class="si-tick">${tick}</span>${t}</li>`).join("")}</ul></div></aside>
      <main class="si-right"><form class="card si-card" data-act-submit="signin"><div class="si-brand">${logo(28, "on-light")}</div><h2>Sign in</h2><p class="si-sub">Capacity, orders and picking for every time slot.</p>
      ${be ? `<div class="alert-box red si-be" role="alert"><span class="al-msg"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/></svg><span><b>Incorrect email or password</b><span class="si-be-s">Check your details and try again.</span></span></span></div>` : ""}
      <div class="field"><label for="em">Email</label><input id="em"${fa("em")} type="email" autocomplete="username" value="${em}">${ferr("em")}</div>
      <div class="field"><label for="pw">Password</label><span class="pw"><input id="pw"${fa("pw")} type="password" autocomplete="current-password" value="${pwv}"><span class="eye" aria-hidden="true">${svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 16)}</span></span>${ferr("pw")}</div>
      <button class="btn filled lg" type="submit">Sign in</button><p class="si-note">Need access? Ask your area manager to add you.</p></form></main></div>`;
  }
  // Mobile frame (375 x 812): the same sign-in page in an iframe, so its own mobile layout applies at 375 px.
  const signinMobile = () => `<div class="phone-stage"><iframe class="phone" title="Mobile sign in (375 × 812)" src="index.html?embed=1#/r24/signin" width="375" height="812"></iframe></div>`;

  // ---------- render ----------
  function drawerFor(P) {
    switch (P.drawer) {
      case "alerts": return alertsDrawer();
      case "sas": return storeAlertsSas();
      case "salerts": return storeAlertsDrawer(P);
      case "account": case "notif": case "snotif": return settingsDrawer(P);
      case "store": return storeSettingsDrawer(P);
      case "restriction": return restrictDrawer();
      case "fte": return fteDrawer(P);
      case "timeslot": return timeslotDrawer(P);
    }
    return "";
  }
  function pageFor(P) {
    if (P.page === "signin") return signin(P.sstate);
    if (P.page === "signin-mobile") return signinMobile();
    if (P.page === "store") return storeDetail(P);
    if (P.page === "orders") return ordersPage();
    if (P.page === "picking") return pickingPage();
    if (P.page === "couriers") return couriersPage();
    return allStores(P);
  }
  function protoSwitcher() {
    return ""; // "Screens" menu removed; routes stay reachable by URL hash
    if (EMBED) return "";
    return `<div class="proto"><button data-act="proto" aria-expanded="${S.protoOpen}">Screens</button>${S.protoOpen ? `<div class="list">${ROUTES.map(([g, l]) => `<h6>${g}</h6>${l.map(([k, n]) => `<a href="#/${k}" ${k === route() ? 'aria-current="page" style="font-weight:700"' : ""}>${n}</a>`).join("")}`).join("")}</div>` : ""}</div>`;
  }
  let triggerEl = null, trigKey = null;
  function render() {
    let r = route(), P = parse(r);
    if (!P) { r = "r19/default"; history.replaceState(null, "", "#/" + r); P = parse(r); }
    const pp = curP; curP = P; enter(P, pp);
    const dr = drawerFor(P);
    $app.innerHTML = pageFor(P) + `<div id="drawer-root">${dr}</div>` + protoSwitcher();
    if (dr) { const c = $app.querySelector(".drawer"); if (c && !(document.activeElement.closest && document.activeElement.closest(".drawer"))) c.focus(); }
    else if (triggerEl && document.contains(triggerEl)) { try { triggerEl.focus(); } catch (e) {} }
    else if (trigKey && !document.activeElement.closest(".menu")) { const c = [...$app.querySelectorAll("[data-act='" + trigKey.act + "']")].find(e => e.textContent.trim() === trigKey.text && (e.dataset.id || "") === trigKey.id && (e.dataset.n || "") === trigKey.n && (e.dataset.s || "") === trigKey.s); if (c) { try { c.focus(); } catch (e) {} } trigKey = null; }
    document.body.style.overflow = dr ? "hidden" : "";
    { const tc = document.getElementById("toasts"); if (tc) placeToasts(tc); }
    if (P.pin) { const c = $app.querySelector('.col[data-i="1"]'); if (c) showTip(c); }
  }
  function renderDrawer() {
    const a = document.activeElement, k = a && a.dataset && a.dataset.k, pos = a && a.selectionStart;
    const root = document.getElementById("drawer-root"); if (!root || !curP) return;
    root.innerHTML = drawerFor(curP);
    if (k) { const n = root.querySelector(`[data-k="${k}"]`); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }
  }
  const refreshView = () => { if (document.querySelector(".drawer")) renderDrawer(); else render(); };
  const resetErrRoute = (from, to) => { if (route() === from) { history.replaceState(null, "", "#/" + to); lastRoute = to; curP = parse(to); } };

  // ---------- events ----------
  const push = () => { S.stack.push(route()); };
  const focusOn = () => S.focus && curP && curP.page !== "all" && curP.id === S.focus.id ? S.focus : null;
  const focusCard = ty => ({ prod: "Prep time", prepup: "Prep time", fc: "Forecast vs capacity", fcslot: "Forecast vs capacity", fill: "Capacity use", idle: "Capacity use" })[ty];
  const kpiHl = name => { const f = focusOn(); return f && name.startsWith(focusCard(f.ty) || "\u0000") ? " hl" : ""; };
  function alertAction(a, id, ty, tt) {
    if (a === "Reopen") {
      if (id >= 0 && ALL[id] && !ALL[id].cap) { const st = ALL[id], prev = Object.assign({}, st), prevAlerts = D.alerts.slice(); Object.assign(st, { status: "OPEN", fte: 2, used: 0, cap: 400, vs: Math.round((st.forecast / 400 - 1) * 100), prep: 1.2, share: 0 }); D.alerts = D.alerts.filter(x => x.s.split(" · ")[0] !== st.name || !/^Closed/.test(x.t)); render();
        toastUndo(st.name + " reopened · it takes orders again", "Undo", () => { Object.keys(st).forEach(k => delete st[k]); Object.assign(st, prev); D.alerts = prevAlerts; render(); }); }
      else toast("Store reopened");
      return;
    }
    if (a === "Manage") { push(); go("r21/restriction"); return; }
    if (id < 0 || isNaN(id)) { toast("Store not found"); return; }
    if (a === "Set pickers (FTE)") { push(); go(fteRoute(id, 0)); return; }
    S.focus = { id, ty, tt };
    go(storeRoute(id, "expanded"));
  }
  document.addEventListener("click", ev => {
    const t = ev.target.closest("[data-act]"), col = ev.target.closest(".col");
    if (col && !t) { showTip(col); return; }
    if (!t) { if (!ev.target.closest(".proto") && S.protoOpen) { S.protoOpen = false; render(); } return; }
    const a = t.dataset.act; if (a !== "alert" && a !== "close") S.focus = null; if (!t.closest(".drawer") && a !== "close") triggerEl = t; if (!t.closest(".drawer") && a !== "close") trigKey = { act: a, text: t.textContent.trim(), id: t.dataset.id || "", n: t.dataset.n || "", s: t.dataset.s || "" };
    const r = route(), P = curP;
    switch (a) {
      case "nav": go(t.dataset.to); break;
      case "signout": go("r24/signin"); break;
      case "forgot": toast("Password reset is not part of this prototype"); break;
      case "menu-open": S.mobileMenu = true; render(); document.querySelector(".menu .menu-toggle")?.focus(); break;
      case "menu-close": S.mobileMenu = false; render(); document.querySelector("[data-act=menu-open]")?.focus(); break;
      case "menu-toggle":
        if (matchMedia("(max-width: 900px)").matches) S.mobileMenu = false; else { S.menuCollapsed = !S.menuCollapsed; lsSet("stoa.menu", S.menuCollapsed ? "collapsed" : "expanded"); }
        render(); { const b = document.querySelector(".menu-toggle"); if (b) b.focus(); } break;
      case "proto": S.protoOpen = !S.protoOpen; render(); break;
      case "att-pg": S.attPg = Math.max(0, (S.attPg || 0) + (+t.dataset.d)); render(); break;
      case "att-toggle":
        if (P.page === "all") { const m = { default: "collapsed", collapsed: "default", one: "one-collapsed", "one-collapsed": "one", zero: "zero" }; go("r19/" + m[P.key]); }
        else { S.attOpenStore = !S.attOpenStore; render(); }
        break;
      case "view-slots": { const tb = document.querySelector("table.t-slots"), box = tb && (tb.closest(".tscroll") || tb); if (box) { box.setAttribute("tabindex", "-1"); box.scrollIntoView({ behavior: "smooth", block: "center" }); box.focus({ preventScroll: true }); box.classList.add("flash"); setTimeout(() => box.classList.remove("flash"), 2000); } break; }
      case "alerts": push(); go("r19/alerts-drawer"); break;
      case "store-alerts": push(); go(`store/${t.dataset.id}/alerts`); break;
      case "notif-settings": push(); go("r20/thresholds"); break;
      case "account-settings": push(); go("r55/account-settings"); break;
      case "settings": push(); go(P.page === "store" ? settingsRoute(P.id) : "r55/account-settings"); break;
      case "restrict": push(); go("r21/restriction"); break;
      case "sort": { const k = t.dataset.k; if (S.sort.k !== k) S.sort = { k, d: "asc" }; else if (S.sort.d === "asc") S.sort.d = "desc"; else S.sort = { k: null, d: null }; S.page = 1; render(); break; }
      case "page": S.page = +t.dataset.n; render(); break;
      case "all-stores": go("r19/default"); break;
      case "search": { const n = $app.querySelector('[data-k="q"]'); S.q = n ? n.value : S.q; S.qd = undefined; S.page = 1; render(); break; }
      case "edit-cap": openCapEdit(buildModel(curP.id), +t.dataset.i, t.dataset.kind); break;
      case "store": { const sid = +t.dataset.id; S.nomkStore = noMkView && NOMK.includes(sid) ? sid : null; go(S.nomkStore === 2 ? "r2/no-marketplaces" : storeRoute(sid, "collapsed")); break; }
      case "alert": alertAction(t.dataset.a, +t.dataset.id, t.dataset.ty, t.dataset.tt); break;
      case "ofilter": S.ordFilter = t.dataset.k; render(); break;
      case "svc": S.service = t.dataset.v; render(); break;
      case "show-closed": S.mkOnly = !S.mkOnly; S.page = 1; render(); break;
      case "chart-page": S.cp = (S.cp || 0) + +t.dataset.d; $tip.style.display = "none"; S.hl = -1; render(); break;
      case "chart-toggle": go(storeRoute(P.id, (P.chart || S.chart) === "expanded" ? "collapsed" : "expanded")); break;
      case "timeslot": push(); go(slotRoute(P.id, +t.dataset.i)); break;
      case "update-shift": push(); go(fteRoute(P.id, +t.dataset.s)); break;
      case "tab": S.tab = t.dataset.t; renderDrawer(); break;
      case "ag-toggle": S.agClosed[t.dataset.p] = !S.agClosed[t.dataset.p]; renderDrawer(); break;
      case "sas-open": S.sas = t.dataset.name; S.sasTy = t.dataset.ty; push(); go("r19/store-alerts"); break;
      case "sas-next": { const g = storeGroups(activeAlerts()).filter(x => x.items.length > 1), i = g.findIndex(x => x.name === S.sas), n = g[(i + 1) % g.length]; S.sas = n.name; S.sasTy = n.top.type; renderDrawer(); break; }
      case "afilter": S.alertFilter = t.dataset.k; renderDrawer(); break;
      case "close": closeDrawer(P); break;
      case "rs-toggle": S.rsOn = !S.rsOn; renderDrawer(); break;
      case "resume-now": S.resumed = true; renderDrawer(); break;
      case "th-show": { const i = +t.dataset.i; S.st.shw[i] = !S.st.shw[i]; renderDrawer(); break; }
      case "save-settings": {
        if (P.drawer === "snotif") { S.storeNotif[P.id] = { th: S.st.th.slice(), thp: S.st.thp.slice(), shw: S.st.shw.slice() }; toast("Changes saved"); go(closeTarget(P)); break; }
        const nw = { prot: S.st.prot.trim(), th: S.st.th.slice(), thp: S.st.thp.slice(), shw: S.st.shw.slice(), touched: JSON.stringify(S.st.shw) !== JSON.stringify(D.thresholds.map(t => t[5])) };
        const from = +S.app.prot, to = +nw.prot, target = closeTarget(P);
        if (from === to) { S.app = nw; toast("Changes saved"); go(target); break; }
        const im = thImpact(from, to), body = `${plural(im.n, "slot")} in ${plural(im.m, "store")} will ${im.close ? "close" : "reopen"} for marketplaces. This applies to all your stores.`;
        openModal({ title: `Change marketplace closing threshold from ${100 - from}% to ${100 - to}%?`, body, ok: "Apply to all stores", onOk: () => {
          const prevProt = S.app.prot; S.app = nw; go(target);
          toastUndo(`Closing threshold changed from ${100 - from}% to ${100 - to}%`, "Undo", () => { S.app = Object.assign({}, S.app, { prot: prevProt }); render(); });
        } });
        break;
      }
      case "save-store-settings": {
        S.storeSet[P.id] = { perFte: String(perFte(P.id)), norm: S.ss.norm.trim(), lim: S.ss.lim.trim() }; toast("Changes saved"); go(closeTarget(P));
        break; }
      case "save-rs": S.rsBase = JSON.stringify([S.rsOn, S.rsResume]); renderDrawer(); break;
      case "save-fte": {
        const key = P.id + ":" + P.shift, old = shiftWeek(P.id, P.shift), nw = S.fte.map((v, i) => ({ fte: numOf(v), fc: old[i].fc }));
        if (nw[0].fte !== old[0].fte) S.shiftOv[key] = nw[0].fte; // index 0 = today
        S.fteSaved[key] = nw; S.fteBase = JSON.stringify(S.fte); S.keepSave = true; go(fteRoute(P.id, P.shift, "saved")); break;
      }
      case "sgrp": S.so[t.dataset.s] = S.so[t.dataset.s] === false; render(); break;
    }
  });

  // City/town combobox behaviour
  (() => {
    let act = 0;
    const isIn = el => el.classList && el.classList.contains("city-in");
    const parts = el => { const c = el.closest("[data-city]"); return c && { c, inp: c.querySelector("input"), ul: c.querySelector("ul") }; };
    const list = (p, q) => { act = 0; p.ul.innerHTML = cityLis(q, 0); p.ul.hidden = false; p.inp.setAttribute("aria-expanded", "true"); };
    const close = p => { p.ul.hidden = true; p.inp.setAttribute("aria-expanded", "false"); p.inp.removeAttribute("aria-activedescendant"); p.inp.placeholder = ""; p.inp.value = cityLabel(S.region); };
    const pick = val => { if (val === undefined) return; S.region = val; S.page = 1; render(); };
    const mark = p => { p.ul.querySelectorAll("li[role=option]").forEach((li, i) => { li.classList.toggle("act", i === act); if (i === act) { p.inp.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } }); };
    document.addEventListener("focusin", ev => { if (!isIn(ev.target)) return; const p = parts(ev.target); p.inp.value = ""; p.inp.placeholder = "Start typing to search"; list(p, ""); });
    document.addEventListener("input", ev => { if (isIn(ev.target)) list(parts(ev.target), ev.target.value); });
    document.addEventListener("mousedown", ev => { const li = ev.target.closest && ev.target.closest("#city-list li[data-val]"); if (li) { ev.preventDefault(); pick(li.dataset.val); } });
    document.addEventListener("focusout", ev => { if (isIn(ev.target)) close(parts(ev.target)); });
    document.addEventListener("keydown", ev => {
      if (!isIn(ev.target)) return; const p = parts(ev.target), n = p.ul.querySelectorAll("li[data-val]").length;
      if (ev.key === "ArrowDown") { ev.preventDefault(); if (p.ul.hidden) list(p, ""); else { act = Math.min(n - 1, act + 1); mark(p); } }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); act = Math.max(0, act - 1); mark(p); }
      else if (ev.key === "Enter") { ev.preventDefault(); const li = p.ul.querySelectorAll("li[data-val]")[act]; if (li) pick(li.dataset.val); }
      else if (ev.key === "Escape") { ev.stopPropagation(); close(p); p.inp.blur(); }
    }, true);
  })();
  // Store combobox behaviour
  (() => {
    let act = 0;
    const parts = el => { const c = el.closest("[data-combo]"); return c && { c, inp: c.querySelector("input"), ul: c.querySelector("ul") }; };
    const open = (p, q) => { act = 0; p.ul.innerHTML = storeLis(q, 0); p.ul.hidden = false; p.inp.setAttribute("aria-expanded", "true"); };
    const close = p => { p.ul.hidden = true; p.inp.setAttribute("aria-expanded", "false"); p.inp.removeAttribute("aria-activedescendant"); { const s0 = ALL[+p.c.dataset.combo]; p.inp.value = s0.name + ", " + s0.sub.split(" · ")[0]; } };
    const pick = (p, val) => { if (val === undefined) return; if (val === "__all") go("r19/default"); else go(storeRoute(+val, (curP && curP.chart) || S.chart)); };
    const mark = p => { p.ul.querySelectorAll("li[role=option]").forEach((li, i) => { li.classList.toggle("act", i === act); li.setAttribute("aria-selected", i === act); if (i === act) { p.inp.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } }); };
    document.addEventListener("focusin", ev => { if (!ev.target.classList || !ev.target.classList.contains("combo-in")) return; const p = parts(ev.target); ev.target.select(); open(p, ""); });
    document.addEventListener("input", ev => { if (!ev.target.classList || !ev.target.classList.contains("combo-in")) return; const p = parts(ev.target); open(p, ev.target.value); });
    document.addEventListener("mousedown", ev => { const li = ev.target.closest && ev.target.closest("#store-list li[data-val]"); if (li) { ev.preventDefault(); pick(parts(li), li.dataset.val); } });
    document.addEventListener("focusout", ev => { if (ev.target.classList && ev.target.classList.contains("combo-in")) close(parts(ev.target)); });
    document.addEventListener("keydown", ev => {
      if (!ev.target.classList || !ev.target.classList.contains("combo-in")) return; const p = parts(ev.target); const n = p.ul.querySelectorAll("li[data-val]").length;
      if (ev.key === "ArrowDown") { ev.preventDefault(); if (p.ul.hidden) open(p, ""); else { act = Math.min(n - 1, act + 1); mark(p); } }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); act = Math.max(0, act - 1); mark(p); }
      else if (ev.key === "Enter") { ev.preventDefault(); const li = p.ul.querySelectorAll("li[data-val]")[act]; if (li) pick(p, li.dataset.val); }
      else if (ev.key === "Escape") { ev.stopPropagation(); close(p); p.inp.blur(); }
    }, true);
  })();
  // Number steppers: the chevrons in .input.num are a background icon; make them work (click top half = +1, bottom half = -1, ArrowUp/Down too).
  const stepNum = (el, dir) => {
    const min = el.min !== "" ? +el.min : -Infinity, max = el.max !== "" ? +el.max : Infinity;
    const cur = parseFloat(String(el.value).replace(",", ".")); const base = isNaN(cur) ? 0 : cur;
    const stp = +el.dataset.step || 1, nv = Math.round(Math.min(max, Math.max(min, base + dir * stp)) * 100) / 100;
    el.value = String(nv);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const inStepZone = (el, ev) => { const r = el.getBoundingClientRect(); return ev.clientX >= r.right - 28 && ev.clientX <= r.right; };
  document.addEventListener("mousedown", ev => {
    const el = ev.target; if (!el.classList || !el.classList.contains("num") || el.disabled || !inStepZone(el, ev)) return;
    ev.preventDefault();
    const r = el.getBoundingClientRect(); const dir = ev.clientY < r.top + r.height / 2 ? 1 : -1;
    const k = el.dataset.k; stepNum(el, dir);
    const n = k && document.querySelector(`[data-k="${k}"]`); if (n) n.focus();
  });
  document.addEventListener("mousemove", ev => {
    const el = ev.target; if (el.classList && el.classList.contains("num")) el.style.cursor = inStepZone(el, ev) ? "pointer" : "";
  });
  document.addEventListener("keydown", ev => {
    const el = ev.target; if (!el.classList || !el.classList.contains("num") || (ev.key !== "ArrowUp" && ev.key !== "ArrowDown")) return;
    ev.preventDefault(); const k = el.dataset.k; stepNum(el, ev.key === "ArrowUp" ? 1 : -1);
    const n = k && document.querySelector(`[data-k="${k}"]`); if (n) n.focus();
  });
  document.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.dataset && ev.target.dataset.k === "q") { ev.preventDefault(); S.q = ev.target.value; S.qd = undefined; S.page = 1; render(); } });
  document.addEventListener("input", ev => {
    const k = ev.target.dataset && ev.target.dataset.k; if (!k) return;
    const v = ev.target.value;
    if (k === "q") { S.qd = v; return; } // typed text is applied by the Search button or Enter
    if (k.startsWith("th:")) S.st.th[+k.slice(3)] = v;
    else if (k === "prot") S.st.prot = /^\d+$/.test(v.trim()) && +v <= 100 ? String(100 - +v) : v;
    else if (k === "ss:perFte") S.ss.perFte = v;
    else if (k === "ss:norm") S.ss.norm = v;
    else if (k === "ss:lim") S.ss.lim = v;
    else if (k === "rs:resume") S.rsResume = v;
    else if (k.startsWith("fte:")) { S.fte[+k.slice(4)] = v; if (/set-fte\/\d-(saved|error)$/.test(route())) resetErrRoute(route(), fteRoute(curP.id, curP.shift)); }
    else if (k.startsWith("dp:")) return;
    else return;
    renderDrawer();
  });
  document.addEventListener("change", ev => {
    const k = ev.target.dataset && ev.target.dataset.k; if (!k) return;
    const v = ev.target.value, P = curP;
    if (k.startsWith("thp:")) { S.st.thp[+k.slice(4)] = v; renderDrawer(); }
    else if (k === "service") { S.service = v; render(); }
    else if (k === "region") { S.region = v; S.page = 1; render(); }
    else if (k.startsWith("dp:")) { const n = Math.floor(+v); S.dp[k.slice(3)] = String(v).trim() === "" || isNaN(n) || n < 0 ? "" : String(n); render(); const f = document.querySelector(`[data-k="${k}"]`); if (f) f.focus(); }
    else if (k === "per") { S.per = +v; S.page = 1; render(); }
    else if (k === "store") { if (v === "__all") go("r19/default"); else go(storeRoute(+v, P.chart || S.chart)); }
    else if (k === "period") { S.day = +v; render(); }
  });
  document.addEventListener("submit", ev => { if (ev.target.dataset.actSubmit === "signin") {
      ev.preventDefault(); const f = ev.target, em = f.querySelector("#em"), pw = f.querySelector("#pw"); let bad = null;
      f.querySelectorAll(".si-err").forEach(n => n.remove());
      [[em, "Required field", !em.value.trim()],[em, "Enter a valid email", em.value.trim() && !/^\S+@\S+\.\S+$/.test(em.value.trim())], [pw, "Required field", !pw.value]].forEach(([inp, msg, isBad]) => {
        inp.classList.toggle("err", isBad); inp.toggleAttribute("aria-invalid", isBad);
        if (isBad) { const sp = document.createElement("span"); sp.className = "err-msg si-err"; sp.id = "err-" + inp.id; sp.textContent = msg; inp.setAttribute("aria-describedby", sp.id); (inp.closest(".pw") || inp).after(sp); bad = bad || inp; }
      });
      if (bad) { bad.focus(); return; }
      if (EMBED) { toast("Signed in (demo)"); return; }
      go("r19/default");
    } });
  document.addEventListener("keydown", ev => {
    if (modalCfg) {
      if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); capCfg ? closeCapEdit(false) : closeModal(false); return; }
      if (capCfg && ev.key === "Enter" && ev.target.id === "ce-v") { ev.preventDefault(); closeCapEdit(true); return; }
      if (ev.key === "Tab") { const f = [...$modal.querySelectorAll("button:not([disabled]),input,select")], first = f[0], last = f[f.length - 1], a = document.activeElement;
        if (!$modal.contains(a)) { first.focus(); ev.preventDefault(); } else if (ev.shiftKey && a === first) { last.focus(); ev.preventDefault(); } else if (!ev.shiftKey && a === last) { first.focus(); ev.preventDefault(); } }
      return;
    }
    if (ev.key === "Escape") {
      if (S.mobileMenu) { S.mobileMenu = false; render(); document.querySelector("[data-act=menu-open]")?.focus(); return; }
      if (S.protoOpen) { S.protoOpen = false; render(); return; }
      $tip.style.display = "none";
      if (document.querySelector(".drawer")) closeDrawer(curP);
    }
    if (ev.key === "Tab") {
      const d = document.querySelector(".drawer"); if (!d) return;
      const f = [...d.querySelectorAll("button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]")].filter(x => x.offsetParent !== null);
      if (!f.length) return; const first = f[0], last = f[f.length - 1];
      if (!d.contains(document.activeElement)) { first.focus(); ev.preventDefault(); }
      else if (ev.shiftKey && document.activeElement === first) { last.focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && document.activeElement === last) { first.focus(); ev.preventDefault(); }
    }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList && ev.target.classList.contains("col")) { ev.preventDefault(); showTip(ev.target); }
  });
  // tooltip: hover (desktop), tap (mobile), focus
  function showTip(col) {
    const i = +col.dataset.i, s = curSlots[i]; if (!s) return;
    S.hl = i; document.querySelectorAll(".col").forEach(c => c.classList.toggle("hl", +c.dataset.i === i));
    $tip.innerHTML = `<div><span><span class="sw" style="background:var(--brand)"></span>Capacity</span><b>${s.cap}</b></div><div><span><span class="sw" style="background:var(--forecast)"></span>Forecast</span><b>${s.fc}</b></div><div><span><span class="sw" style="background:#c65200"></span>Committed</span><b>${s.com}</b></div>`;
    const b = col.getBoundingClientRect();
    $tip.style.display = "block"; const tw = 170; const right = b.left + b.width / 2 + 36 + 10 + tw < innerWidth; $tip.style.left = (right ? b.left + b.width / 2 + 36 + 10 : b.left + b.width / 2 - 36 - 10 - tw) + "px"; $tip.style.top = b.top + 8 + "px"; $tip.classList.toggle("flip", !right);
  }
  document.addEventListener("mouseover", ev => { const c = ev.target.closest(".col"); if (c && matchMedia("(hover:hover)").matches) showTip(c); });
  document.addEventListener("mouseout", ev => { const c = ev.target.closest(".col"); if (c && !c.contains(ev.relatedTarget)) { $tip.style.display = "none"; S.hl = -1; c.classList.remove("hl"); } });
  document.addEventListener("focusin", ev => { const c = ev.target.closest && ev.target.closest(".col"); if (c) showTip(c); });
  document.addEventListener("focusout", ev => { if (ev.target.classList && ev.target.classList.contains("col")) { $tip.style.display = "none"; ev.target.classList.remove("col-f"); } });

  window.addEventListener("hashchange", () => { $tip.style.display = "none"; S.hl = -1; render(); });
  render();

  // DEMO ONLY (not part of the design): country switcher, outside the app layout, hidden in print and in embedded frames.
  if (!EMBED && D.countries) {
    const box = document.createElement("div"); box.className = "sw-pill cc";
    box.innerHTML = `<label for="cc-sel">Country</label><select id="cc-sel">` + Object.keys(D.countries).map(k => `<option value="${k}"${k === D.country ? " selected" : ""}>${D.countries[k].label}</option>`).join("") + `</select>`;
    box.querySelector("select").addEventListener("change", ev => {
      const c = ev.target.value; if (c === D.country) return;
      lsSet("stoa.country", c);
      const u = new URL(location.href); u.searchParams.set("c", c); location.href = u.toString(); location.reload();
    });
    let g = document.getElementById("sw-group"); if (!g) { g = document.createElement("div"); g.id = "sw-group"; g.className = "sw-group"; document.body.appendChild(g); }
    g.appendChild(box);
  }
})();

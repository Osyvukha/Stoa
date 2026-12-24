// Single source of truth for mock data. Copied from Figma "Stoa - Draft 4 11.26.2026" (working page).
window.DATA = {
  // used/cap = capacity use today; orders so far / target are computed from forecast x share (see ordersOf in app.js); prep = min/item
  stores: [
    { name: "Calea Floreasca 133", sub: "București · Darkstore", status: "CLOSED", fte: 0, used: null, cap: null, forecast: 420, vs: null, prep: null, earned: null, target: null },
    { name: "Șos. Colentina 410", sub: "București · Store", status: "CLOSED", fte: 0, used: null, cap: null, forecast: 350, vs: null, prep: null, earned: null, target: null },
    { name: "Bd. Timișoara 26", sub: "Timișoara · Darkstore", status: "OPEN", fte: 3.5, used: 445, cap: 630, forecast: 604, vs: -4, ord: [438, 490], prep: 1.9, earned: "13.3M", target: "14.8M", detail: "timisoara" },
    { name: "Șos. Pipera 45", sub: "București · Darkstore", status: "OPEN", fte: 5.0, used: 745, cap: 760, forecast: 980, vs: 29, prep: 1.3, earned: "18.7M", target: "20.8M" },
    { name: "Calea Victoriei 200", sub: "București · Darkstore", status: "OPEN", fte: 6.0, used: 690, cap: 700, forecast: 833, vs: 19, prep: 1.1, earned: "21.2M", target: "23.5M" },
    { name: "Bd. Iuliu Maniu 300", sub: "București · Store", status: "OPEN", fte: 3.5, used: 700, cap: 720, forecast: 857, vs: 19, prep: 1.4, earned: "15.8M", target: "17.5M" },
    { name: "Șos. Ștefan cel Mare 12", sub: "București · Store", status: "IDLE", fte: 2.0, used: 210, cap: 640, forecast: 563, vs: -12, prep: 1.5, earned: "5.3M", target: "5.8M" },
    { name: "Șos. Mihai Bravu 20", sub: "București · Store", status: "OPEN", fte: 2.5, used: 470, cap: 520, forecast: 561, vs: 8, prep: 1.7, earned: "12.8M", target: "14.2M" },
    { name: "Calea Rahovei 266", sub: "Brașov · Store", status: "IDLE", fte: 1.5, used: 90, cap: 300, forecast: 210, vs: -30, prep: 1.3, earned: "3.1M", target: "3.5M" },
    { name: "Bd. Unirii 35", sub: "Iași · Store", status: "OPEN", fte: 3.0, used: 510, cap: 600, forecast: 558, vs: -7, prep: 1.4, earned: "10.2M", target: "11.3M" }
  ],
  regions: ["All", "București", "Cluj-Napoca", "Timișoara", "Iași", "Constanța", "Brașov"],
  // [label, value, change vs the same time yesterday, direction 1 up / 0 down]
  kpisAll: [
    ["Capacity use", "82%", "+4%", 1], ["Forecast vs capacity", "+12%", "+3%", 1], ["Orders vs target", "−10%", "−2%", 1],
    ["Available FTE", "96.5", "+8.5", 1], ["Best store · Victoriei", "128k lei", "+6%", 1]
  ],
  // priority: high | med | low. type keys match the filter pills. Actions: Reopen / Update / Manage / Review / Add picker
  alerts: [
    { p: "high", type: "closed", c: "Closed", t: "Marketplaces closed 7 h (max 6 h)", s: "Calea Floreasca 133 · București · Darkstore", a: "Reopen" },
    { p: "high", type: "fte", c: "No capacity", t: "No capacity today", s: "Calea Floreasca 133 · București · Darkstore", a: "Review" },
    { p: "med", type: "fc", c: "Day forecast", t: "Orders forecast 546 today, no capacity set", s: "Calea Floreasca 133 · București · Darkstore", a: "Review" },
    { p: "low", type: "tomorrow", c: "Tomorrow not set", t: "Capacity for tomorrow not set", s: "Calea Floreasca 133 · București · Darkstore", a: "Review" },
    { p: "high", type: "fte", c: "No capacity", t: "No capacity today", s: "Șos. Colentina 410 · București · Store", a: "Review" },
    { p: "high", type: "closed", c: "Closed", t: "Marketplaces closed 7 h (max 6 h)", s: "Șos. Colentina 410 · București · Store", a: "Reopen" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.9 min/item (norm 1.2)", s: "Bd. Timișoara 26 · Timișoara · Darkstore", a: "Manage", restricted: true },
    { p: "med", type: "fc", c: "Day forecast", t: "Orders forecast 20% over capacity 11:00–12:00", s: "Bd. Timișoara 26 · Timișoara · Darkstore", a: "Review" },
    { p: "med", type: "fill", c: "Fast fill", t: "Slot approaching capacity 12:00–13:00 · 90% full", s: "Bd. Timișoara 26 · Timișoara · Darkstore", a: "Review" },
    { p: "med", type: "fc", c: "Day forecast", t: "Orders forecast 29% over capacity today", s: "Șos. Pipera 45 · București · Darkstore", a: "Review" },
    { p: "med", type: "fill", c: "Fast fill", t: "Slot approaching capacity 12:00–13:00 · 98% full", s: "Șos. Pipera 45 · București · Darkstore", a: "Review" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.3 min/item (norm 1.2)", s: "Șos. Pipera 45 · București · Darkstore", a: "Manage" },
    { p: "med", type: "prepup", c: "Prep rising", t: "Prep slowing: 1.2 → 1.7 min/item in 1 h", s: "Șos. Mihai Bravu 20 · București · Store", a: "Review" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.7 min/item (norm 1.2)", s: "Șos. Mihai Bravu 20 · București · Store", a: "Manage" },
    { p: "med", type: "fc", c: "Day forecast", t: "Orders forecast 19% over capacity today", s: "Bd. Iuliu Maniu 300 · București · Store", a: "Review" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.4 min/item (norm 1.2)", s: "Bd. Iuliu Maniu 300 · București · Store", a: "Manage" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.5 min/item (norm 1.2)", s: "Șos. Ștefan cel Mare 12 · București · Store", a: "Manage" },
    { p: "low", type: "idle", c: "Idle", t: "67% of capacity unused since 10:00", s: "Șos. Ștefan cel Mare 12 · București · Store", a: "Review" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.3 min/item (norm 1.2)", s: "Calea Rahovei 266 · Brașov · Store", a: "Manage" },
    { p: "low", type: "idle", c: "Idle", t: "70% of capacity unused since 10:30", s: "Calea Rahovei 266 · Brașov · Store", a: "Review" },
    { p: "med", type: "prod", c: "Slow prep", t: "Slow prep: 1.4 min/item (norm 1.2)", s: "Bd. Unirii 35 · Iași · Store", a: "Manage" }
  ],


  alertTypes: [["all", "All"], ["closed", "Closed"], ["fte", "No capacity"], ["prod", "Slow prep"], ["prepup", "Prep rising"], ["fill", "Fast fill"], ["fc", "Day forecast"], ["idle", "Idle"], ["tomorrow", "Tomorrow not set"]],
  // Notification settings rows: [label, value, unit, priority, description, shown]
  thresholds: [
    ["Store closed", 6, "h", "High", "Notification after closed for (hours)", true], ["Fulfilment capacity zero", 0, "orders", "High", "Notification when capacity is at or below (orders)", true],
    ["Slow preparation", 1.2, "min/item", "Medium", "Prep time above (min/item)", true], ["Prep time rising", 0.5, "min/item", "Medium", "Prep time rises by (min/item)", true],
    ["Fast fill", 20, "%", "Medium", "Filling faster than plan (%)", true], ["Forecast above capacity", 10, "%", "Medium", "Notification when forecast is over by (%)", true],
    ["Idle capacity", 30, "min", "Low", "Notification when unused for (minutes)", true],
    ["Tomorrow not set", "10:00", "time", "Low", "Notify if tomorrow is not set by (time)", true]
  ],
  // One own-channel protection threshold per account (%). Marketplaces are Open/Closed only.
  account: { protect: 20, perFte: 200, norm: 1.2 },
  // Bd. Timișoara 26, today: capacity, committed, available (reserved = cap - committed - available), forecast
  timisoara: {
    slots: [
      { r: "08:00–09:00", cap: 90, com: 65, av: 15, fc: 96 }, { r: "09:00–10:00", cap: 80, com: 58, av: 13, fc: 86 },
      { r: "10:00–11:00", cap: 60, com: 42, av: 0, fc: 64 }, { r: "11:00–12:00", cap: 70, com: 52, av: 10, fc: 84 },
      { r: "12:00–13:00", cap: 80, com: 72, av: 2, fc: 58, internal: { "Same day": 43 }, market: { Wolt: 21, Glovo: 8 } },
      { r: "13:00–14:00", cap: 100, com: 60, av: 30, fc: 84 },
      { r: "14:00–15:00", cap: 80, com: 52, av: 20, fc: 70 }, { r: "15:00–16:00", cap: 70, com: 44, av: 22, fc: 62 }
    ],
    // Collect has its own figures (Figma 3141:26356): fulfilment capacity = limit, 08:00–14:00
    collect: [
      { r: "08:00–09:00", cap: 40, com: 30, fc: 42 }, { r: "09:00–10:00", cap: 36, com: 28, fc: 40 }, { r: "10:00–11:00", cap: 28, com: 20, fc: 26 },
      { r: "11:00–12:00", cap: 30, com: 22, fc: 36 }, { r: "12:00–13:00", cap: 40, com: 36, fc: 37 }, { r: "13:00–14:00", cap: 44, com: 34, fc: 48 }
    ],
    // Set pickers (FTE) drawer: the next 7 days starting today (Thu 26 Nov): FTE per shift, forecast per day
    week: [
      { fte: [1.5, 2.0, 2.0, 1.0, 1.5, 1.5, 1.5], fc: [260, 350, 400, 170, 250, 245, 240] },
      { fte: [2.0, 2.0, 2.5, 1.0, 2.0, 2.0, 2.0], fc: [270, 340, 380, 160, 260, 255, 250] }
    ],
    shiftFte: [1.5, 2.0]
  },
  days: ["Today", "Fri 27 Nov", "Sat 28 Nov", "Sun 29 Nov", "Mon 30 Nov", "Tue 1 Dec", "Wed 2 Dec"],
  week: ["Thu 26 Nov", "Fri 27 Nov", "Sat 28 Nov", "Sun 29 Nov", "Mon 30 Nov", "Tue 1 Dec", "Wed 2 Dec"]
};

/* ------------------------------------------------------------------
   PLACEHOLDER DATA (not from Figma): 250 generated stores, deterministic
   (seeded PRNG), so pagination, search and filters have real counts.
   The first 10 stores are the real Figma fixtures and are untouched.
------------------------------------------------------------------- */
(function (D) {
  function rng(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  D.rng = rng;
  D.hash = function (s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const streets = ["Calea Dorobanților", "Bd. Decebal", "Șos. Olteniței", "Str. Lipscani", "Calea Griviței", "Bd. Basarab", "Șos. Berceni", "Str. Mihai Eminescu", "Bd. Regina Elisabeta", "Calea Călărași", "Șos. Virtuții", "Bd. Pache Protopopescu", "Str. Vitan", "Bd. Ion Mihalache", "Șos. Alexandriei", "Calea Moșilor", "Bd. Dacia", "Str. Fabrica de Glucoză", "Șos. Panduri", "Bd. Chișinău", "Str. Cernădești", "Bd. Mircea Vodă", "Șos. Giurgiului", "Str. Popa Savu", "Bd. Carol I", "Șos. Mihai Bravu", "Calea Plevnei", "Bd. Metalurgiei", "Str. Aviatorilor", "Bd. Timișoara"];
  const RO_CITIES = ["București", "Constanța", "Iași", "Cluj-Napoca", "Brașov", "Timișoara"];
  const fixtures = D.stores.map((s, i) => Object.assign({}, s, { id: i, region: s.sub.split(" · ")[0], kind: s.sub.split(" · ")[1] }));
  const used = new Set(fixtures.map(s => s.name));
  const R = rng(2611), out = fixtures.slice();
  while (out.length < 260) {
    const name = streets[Math.floor(R() * streets.length)] + " " + (1 + Math.floor(R() * 320));
    if (used.has(name)) continue; used.add(name);
    const city = RO_CITIES[Math.floor(R() * 6)], kind = R() < 0.38 ? "Darkstore" : "Store", roll = R();
    const status = roll < 0.07 ? "CLOSED" : roll < 0.2 ? "IDLE" : "OPEN";
    const s = { id: out.length, name, region: city, kind, sub: city + " · " + kind, status };
    if (status === "CLOSED") { Object.assign(s, { fte: 0, cap: null, used: null, forecast: Math.round((200 + R() * 260) / 10) * 10, vs: null, prod: null }); }
    else {
      const fte = Math.round((status === "IDLE" ? 1 + R() * 1.5 : 2 + R() * 4.5) * 2) / 2;
      const cap = Math.max(100, Math.round(fte * (120 + R() * 40) / 10) * 10);
      const u = status === "IDLE" ? 0.2 + R() * 0.2 : 0.5 + R() * 0.5;
      const usedN = Math.min(cap, Math.round(cap * u)), vs = Math.round(R() * 60 - 30), k = 0.0225 + R() * 0.009;
      Object.assign(s, { fte, cap, used: usedN, vs, forecast: Math.round(cap * (1 + vs / 100)), prod: Math.round(58 + R() * 40), k, ratio: 1.08 + R() * 0.07 });
    }
    out.push(s);
  }
  // Marketplace rule (one account-level protection threshold, default 20%): a time slot is Closed when its use is above 100% - threshold.
  const hot = s => !s.cap || s.used / s.cap > (100 - D.account.protect) / 100;
  // Keep the placeholder fleet in line with Figma's "205 of 260 stores open on all marketplaces": exactly 55 stores closed on at least one marketplace.
  { let n = out.filter(hot).length; const want = 55;
    for (const s of out.slice(10)) { if (n === want) break; if (n > want && s.cap && hot(s)) { s.used = Math.round(s.cap * .75); n--; } else if (n < want && s.cap && !hot(s) && s.status === "OPEN") { s.used = Math.round(s.cap * .9); n++; } }
    for (const s of out.slice(10)) { if (n <= want) break; if (!s.cap && s.status === "CLOSED") { /* closed stores stay closed */ } } }
  out.forEach(s => {
    // Orders so far today / target (target = today's forecast). Share of target delivered per Figma fixture; generated stores use their own ratio.
    const FR = [0, 0, .894, .899, .902, .903, .913, .902, .886, .903];
    s.share = s.cap ? (s.ratio ? 1 / s.ratio : FR[s.id]) : null; // orders so far = forecast x share (see ordersOf in app.js)
  });
  D.all = out;
  const PREP = { "Bd. Timișoara 26": 1.9, "Șos. Pipera 45": 1.3, "Calea Victoriei 200": 1.1, "Bd. Iuliu Maniu 300": 1.4, "Șos. Ștefan cel Mare 12": 1.5, "Șos. Mihai Bravu 20": 1.7, "Calea Rahovei 266": 1.3, "Bd. Unirii 35": 1.4 };
  out.forEach(s => { if (s.prep === undefined) s.prep = s.cap ? Math.round((1 + D.rng(D.hash(s.name))() * 0.9) * 10) / 10 : null; });

  /* DEMO ONLY (not part of the design): country switcher. Swaps store names, cities and currency labels; all numbers stay identical.
     RO is the default and leaves the data above untouched. Selected via ?c=gr|rs|ro|cz|be (persisted in localStorage). */
  const COUNTRIES = {
    ro: { label: "Romania", cur: "lei", fmt: v => v, best: "Victoriei", money: v => v + " lei" },
    gr: { label: "Greece", cur: "€", best: "Patission", money: v => v + " €",
      regions: ["Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa"],
      fixtures: ["Leof. Alexandras 133", "Leof. Kifisias 410", "Leof. Vouliagmenis 26", "Leof. Syngrou 45", "Patission 200", "Leof. Mesogeion 300", "Ermou 12", "Leof. Athinon 20", "Peiraios 266", "Panepistimiou 35"],
      streets: ["Leof. Marathonos", "Leof. Poseidonos", "Akadimias", "Stadiou", "Solonos", "Vasilissis Sofias", "Leof. Amalias", "Tsimiski", "Egnatia", "Leof. Thivon", "Leof. Kifisou", "Iera Odos", "Patriarchou Ioakeim", "Kolokotroni", "Ippokratous", "Leof. Vasilissis Olgas", "Leof. Dimokratias", "Leof. Papagou", "Mitropoleos", "Agiou Konstantinou", "Leof. Irakleiou", "Kallidromiou", "Leof. Nikis", "Panormou", "Aiolou", "Leof. Pentelis"] },
    rs: { label: "Serbia", cur: "RSD", best: "Nemanjina", money: v => v + " RSD",
      regions: ["Belgrade", "Novi Sad", "Niš", "Kragujevac", "Subotica"],
      fixtures: ["Bulevar kralja Aleksandra 133", "Bulevar oslobođenja 410", "Knez Mihailova 26", "Bulevar Mihajla Pupina 45", "Nemanjina 200", "Bulevar despota Stefana 300", "Zemunski put 12", "Cara Dušana 20", "Takovska 266", "Terazije 35"],
      streets: ["Bulevar Zorana Đinđića", "Knez Miloša", "Resavska", "Njegoševa", "Makedonska", "Kralja Milana", "Alekse Nenadovića", "Mileševska", "Vojvode Stepe", "Pariske komune", "Ustanička", "Brankova", "Dalmatinska", "Francuska", "Kneginje Ljubice", "Jurija Gagarina", "Bulevar vojvode Mišića", "Studentski trg", "Kosovska", "Svetogorska", "Višnjička", "Cvijićeva", "Gospodar Jovanova", "Požeška", "Admirala Geprata", "Rakovička"] },
    cz: { label: "Czechia", cur: "Kč", best: "Wilsonova", money: v => v + " Kč",
      regions: ["Prague", "Brno", "Ostrava", "Plzeň", "Olomouc"],
      fixtures: ["Vinohradská 133", "Evropská 410", "Václavské náměstí 26", "Na Příkopě 45", "Wilsonova 200", "Žitná 300", "Karlovo náměstí 12", "Sokolovská 20", "Politických vězňů 266", "Revoluční 35"],
      streets: ["Italská", "Korunní", "Francouzská", "Seifertova", "Budějovická", "Olšanská", "Plzeňská", "Bělehradská", "Vodičkova", "Vršovická", "Nuselská", "Dejvická", "Patočkova", "Táborská", "Anglická", "Legerova", "Jeseniova", "Kolbenova", "Českomoravská", "Argentinská", "Žižkova", "Spálená", "Kamýcká", "Voctářova", "Na Poříčí"] },
    be: { label: "Belgium (OOS)", cur: "€", best: "Toison d'Or", money: v => "€" + v,
      regions: ["Brussels", "Antwerp", "Ghent", "Liège", "Charleroi"],
      fixtures: ["Chaussée d'Ixelles 133", "Avenue Louise 410", "Boulevard Anspach 26", "Rue Neuve 45", "Avenue de la Toison d'Or 200", "Chaussée de Waterloo 300", "Rue Royale 12", "Avenue de Tervueren 20", "Rue de la Loi 266", "Boulevard Lemonnier 35"],
      streets: ["Avenue de la Couronne", "Chaussée de Charleroi", "Rue Belliard", "Avenue Brugmann", "Rue du Midi", "Chaussée de Mons", "Avenue Churchill", "Rue Haute", "Avenue Rogier", "Chaussée de Haecht", "Rue de Stassart", "Place Flagey", "Avenue de Cortenbergh", "Rue Van Eyck", "Chaussée de Louvain", "Boulevard Poincaré", "Rue Blaes", "Rue de Flandre", "Boulevard Léopold II", "Avenue Molière", "Rue Dansaert", "Chaussée de Gand", "Rue des Palais", "Avenue Slegers", "Rue Gray"] }
  };
  D.countries = COUNTRIES;
  let cc = "ro";
  try { const q = (location.search.match(/[?&]c=([a-z]{2})/) || [])[1], st = localStorage.getItem("stoa.country"); cc = COUNTRIES[q] ? q : COUNTRIES[st] ? st : "ro"; localStorage.setItem("stoa.country", cc); } catch (e) {}
  D.country = cc;
  const C = COUNTRIES[cc];
  D.cur = C.cur;
  // Delivery partners per country: today's slots (Fast delivery, Same day) and later days (Next day).
  const RO = { Wolt: .75, Glovo: .25 }, GR = { Wolt: .35, West: .15, Efood: .35, "Ortec (AB)": .15 }; // shares are demo values
  D.partners = { ro: { today: RO, next: RO }, rs: { today: { Wolt: 1 }, next: { Ortec: 1 } }, gr: { today: GR, next: { "Ortec (AB)": 1 } } }[cc] || { today: RO, next: RO };
  if (cc === "rs" || cc === "gr") D.timisoara.slots.forEach(s => { if (!s.market) return; const tot = Object.values(s.market).reduce((a, b) => a + b, 0), keys = Object.keys(D.partners.today); let left = tot;
    s.market = Object.fromEntries(keys.map((k, i) => { const v = i === keys.length - 1 ? left : Math.round(tot * D.partners.today[k]); left -= v; return [k, v]; })); });
  // Decimal comma outside Romania (RO keeps today's display); money strings follow the country's currency placement.
  D.num = v => cc === "ro" ? String(v) : String(v).replace(".", ",");
  D.money = v => C.money(D.num(v));
  D.kpisAll[4] = ["Best store · " + C.best, "751 orders", "+6%", 1];
  if (cc !== "ro") {
    const oldNames = out.map(s => s.name), oldRegions = D.regions.slice(1);
    const R2 = rng(D.hash("names|" + cc)), taken = new Set();
    out.forEach((s, i) => {
      let name = i < 10 ? C.fixtures[i] : "";
      while (!name || taken.has(name)) name = C.streets[Math.floor(R2() * C.streets.length)] + " " + (1 + Math.floor(R2() * 320));
      taken.add(name); s.name = name;
      s.region = C.regions[Math.max(0, ["București", "Iași", "Cluj-Napoca", "Brașov", "Timișoara"].indexOf(s.region))]; s.sub = s.region + " · " + s.kind;
    });
    D.regions = ["All"].concat(C.regions);
    D.alerts.forEach(a => {
      const parts = a.s.split(" · "), i = oldNames.indexOf(parts[0]);
      if (i >= 0) a.s = [out[i].name, out[i].region, parts[2]].join(" · ");
    });
  }
})(window.DATA);

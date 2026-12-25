import { c } from "./theme.js";
import { useState, useEffect, useRef } from "react";
import { Center, Text } from "@mantine/core";
import { Shell, PageHead, Body } from "./Shell.jsx";
import AllStores from "./AllStores.jsx";
import StorePage from "./Store.jsx";
import SignIn from "./SignIn.jsx";
import { AlertsDrawer, SettingsDrawer, StoreSettingsDrawer, RestrictionDrawer, TimeslotDrawer, EditModal } from "./Drawers.jsx";
import { useRoute, useApp, go, bump, storeRoute } from "./store.js";
import { ALL } from "./model.js";

function parse(r) {
  let m;
  if (["orders", "picking", "couriers"].includes(r)) return { page: r };
  if ((m = r.match(/^r24\/signin(?:-(validation|error|mobile))?$/))) return { page: "signin", state: m[1] };
  const all = { "r19/alerts-drawer": "alerts", "r20/thresholds": "notif", "r55/account-settings": "account", "r21/pick": "restriction" };
  if (r === "r20/from-list") return { page: "all", drawer: "notif", base: "r19/default", back: "r19/alerts-drawer" };
  if (r in all) return { page: "all", drawer: all[r], base: "r19/default" };
  const fx = { "r2/collapsed": { id: 2 }, "r2/expanded": { id: 2, chart: "expanded" }, "r2/half-hour": { id: 2, chart: "expanded", half: true }, "r2/collect": { id: 2, svc: "Collect" }, "r2/closed": { id: 1 },
    "r2/no-marketplaces": { id: 2, noMk: true }, "r2/timeslot": { id: 2, drawer: "timeslot", slot: 4 }, "r2/store-settings": { id: 2, drawer: "store" }, "r21/restriction": { id: 2, drawer: "restriction" } };
  if (fx[r]) return { page: "store", ...fx[r] };
  if ((m = r.match(/^store\/(\d+)\/(collapsed|expanded|settings|timeslot\/(\d+))$/)) && +m[1] < ALL.length)
    return { page: "store", id: +m[1], chart: m[2] === "expanded" ? "expanded" : undefined, drawer: m[2] === "settings" ? "store" : m[3] !== undefined ? "timeslot" : undefined, slot: +m[3] };
  return { page: "all" };
}

export default function App() {
  const route = useRoute(), P = parse(route), S = useApp();
  const [edit, setEdit] = useState(null);
  const forced = useRef(false);
  useEffect(() => { setEdit(null); if (P.svc) { S.service = P.svc; forced.current = true; bump(); } else if (forced.current) { S.service = "All"; forced.current = false; bump(); } }, [route]);
  useEffect(() => { if (!P.drawer) scrollTo(0, 0); }, [P.page, P.id]);
  if (P.page === "signin") return P.state === "mobile" ? <Center mih="100vh"><iframe title="Mobile sign in (375 × 812)" src="index.html#/r24/signin" width="375" height="812" style={{ border: `1px solid ${c.line}` }} /></Center> : <SignIn key={route} state={P.state} />;
  if (["orders", "picking", "couriers"].includes(P.page)) {
    const t = { orders: "Orders", picking: "In-store picking", couriers: "Couriers" }[P.page];
    return <Shell active={P.page}><PageHead title={t} /><Body><Text c="dimmed">Placeholder. This page is not designed in Figma yet.</Text></Body></Shell>;
  }
  const close = () => go(P.back || (P.page === "store" ? storeRoute(P.id) : "r19/default"));
  const settings = () => go(P.id === 2 ? "r2/store-settings" : `store/${P.id}/settings`);
  const slotTo = i => go(P.id === 2 && i === 4 ? "r2/timeslot" : `store/${P.id}/timeslot/${i}`);
  return <Shell>
    {P.page === "store"
      ? <StorePage key={`${P.id}-${P.chart}-${P.half}`} {...P} onEdit={(m, i, kind) => setEdit({ m, i, kind })} onSettings={settings} onSlot={slotTo} />
      : <AllStores key={P.drawer ? "base" : route} route={P.base || route} />}
    {P.drawer === "alerts" && <AlertsDrawer onClose={close} />}
    {(P.drawer === "account" || P.drawer === "notif") && <SettingsDrawer key={P.drawer} account={P.drawer === "account"} onClose={close} />}
    {P.drawer === "store" && <StoreSettingsDrawer id={P.id} onClose={close} />}
    {P.drawer === "restriction" && <RestrictionDrawer key={P.id ?? "pick"} id={P.id} onClose={close} />}
    {P.drawer === "timeslot" && <TimeslotDrawer id={P.id} slot={P.slot} noMk={P.noMk} onClose={() => { close(); setTimeout(() => document.querySelector(`[data-slot="${P.slot}"]`)?.focus(), 350); }} onStoreSettings={settings} editing={!!edit} onEdit={(m, i, kind) => setEdit({ m, i, kind })} onSlot={slotTo} />}
    {edit && <EditModal edit={edit} onClose={() => setEdit(null)} />}
  </Shell>;
}

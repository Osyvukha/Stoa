import { useState, useEffect } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Drawer, Modal, Stack, Group, Text, Title, Button, Chip, Paper, Anchor, NumberInput, Select, Switch, TextInput, Checkbox, Progress, Table, Alert, Badge, Tooltip, ActionIcon, ScrollArea } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconSettings, IconInfoCircle, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Prio } from "./Notifications.jsx";
import { groups, countLabel, idByName } from "./AllStores.jsx";
import { subOf } from "./Store.jsx";
import { go, bump, useApp, storeRoute } from "./store.js";
import { c } from "./theme.js";
import { internalType, D, ALL, NOMK, editKey, perFte, REASONS, range, total, pct, activeAlerts, buildModel, slotClosed, mkLimit, vsText, dayLabel, thImpact, impactText, plural, storeImpact } from "./model.js";

export const toast = message => notifications.show({ message, autoClose: 5000 });
const undoToast = (message, restore) => { const id = "undo"; notifications.hide(id); setTimeout(() => notifications.show({ id, autoClose: 8000, message: <Group justify="space-between" wrap="nowrap"><Text size="sm">{message}</Text><Anchor component="button" size="sm" onClick={() => { restore(); bump(); notifications.hide(id); }}>Undo</Anchor></Group> }), 0); };
const storeName = id => <div><Title order={5} c="black">{ALL[id].name}</Title><Text size="sm" c="dimmed">{subOf(ALL[id])}</Text></div>;
const pctBad = v => v === "" ? "Enter a number" : +v < 0 || +v > 100 ? "Enter 0 to 100" : null;
// Opened a tick later, so the Escape press that asked for it does not close the dialog at once
const later = f => setTimeout(f, 0);
const NORM_MIN = 0.5, NORM_MAX = 10;
const normError = v => v === "" || isNaN(+v) ? "Enter a number" : +v < NORM_MIN || +v > NORM_MAX ? `Enter ${NORM_MIN} to ${NORM_MAX}` : null;
const Discard = ({ opened, onKeep, onDiscard, children = "Your settings haven't been saved." }) => <Modal opened={opened} onClose={onKeep} title="Discard changes?">
  <Text size="sm">{children}</Text><Group justify="flex-end" mt="lg"><Button variant="default" onClick={onKeep}>Keep editing</Button><Button onClick={onDiscard}>Discard</Button></Group></Modal>;
export const histKey = (kind, key) => kind + ":" + key;
const saveLimit = (kind, changes, title, reason) => {
  const S_ = changes.S, store = kind === "dp" ? S_.dp : S_.fp, id = "limit-" + title + changes.list[0].key;
  const prev = changes.list.map(({ key }) => ({ key, had: key in store, v: store[key], h: S_.hist[histKey(kind, key)] }));
  const ids = () => activeAlerts().map(a => [a.type, a.s, a.slot, a.collect, (a.t.match(/\d\d:\d\d–\d\d:\d\d/) || [])[0]].join("|"));
  const before = ids(), at = new Date().toTimeString().slice(0, 5);
  changes.list.forEach(({ key, from, to }) => { store[key] = String(to); S_.hist[histKey(kind, key)] = { from, to, reason, at, prev: S_.hist[histKey(kind, key)] }; }); bump();
  const after = ids(), gone = before.filter(x => !after.includes(x)).length, added = after.filter(x => !before.includes(x)).length;
  const effect = [gone && `${plural(gone, "notification")} resolved`, added && (gone ? `${added} new` : plural(added, "new notification"))].filter(Boolean).join(", ");
  const what = changes.list.length > 1 ? `${title} saved for ${changes.list.length} slots` : `${title} saved`;
  const undo = () => { prev.forEach(p => { if (p.had) store[p.key] = p.v; else delete store[p.key]; if (p.h) S_.hist[histKey(kind, p.key)] = p.h; else delete S_.hist[histKey(kind, p.key)]; }); bump(); notifications.hide(id); };
  notifications.hide(id);
  setTimeout(() => notifications.show({ id, autoClose: 8000, message: <Group justify="space-between"><Text size="sm">{what}{effect && ` · ${effect}`}</Text><Anchor component="button" size="sm" onClick={undo}>Undo</Anchor></Group> }), 0);
};
// Warning alerts as drawn in Figma: outline, DS colour, info icon
const Warn = props => <Alert variant="outline" icon={<IconInfoCircle size={18} />} {...props} />;
const Frame = ({ title, onClose, footer, children, extra, bare, esc = true }) => <Drawer opened closeOnEscape={esc} onClose={onClose} title={<Group gap="md"><Text fw={600}>{title}</Text>{extra}</Group>} closeButtonProps={{ "aria-label": "Close" }} classNames={{ content: footer && !bare ? "drawer-frame drawer-footed" : "drawer-frame" }}
  styles={{ content: { display: "flex", flexDirection: "column" }, body: { flex: 1, display: "flex", flexDirection: "column", ...(footer && !bare ? { paddingBottom: 0 } : {}) } }}>
  <Stack gap="md" style={{ flex: 1 }}>{children}</Stack>
  {footer && !bare && <Group justify="flex-end" py="md" style={{ position: "sticky", bottom: 0, zIndex: 2, background: "#fff", borderTop: "1px solid #e9ecef" }}>{footer}</Group>}
</Drawer>;

export function AlertsDrawer({ onClose }) {
  const S = useApp();
  const small = useMediaQuery("(max-width: 760px)");
  const [f, setF] = useState("all");
  const act = activeAlerts(), list = act.filter(a => f === "all" || a.type === f);
  return <Frame title={countLabel(act)} onClose={onClose} extra={small ? <ActionIcon variant="subtle" aria-label="Settings" onClick={() => go("r20/from-list")}><IconSettings size={18} /></ActionIcon>
    : <Button variant="subtle" size="compact-sm" leftSection={<IconSettings size={16} />} onClick={() => go("r20/from-list")}>Settings</Button>}>
    <Chip.Group value={f} onChange={setF}><Group gap="xs">{D.alertTypes.filter(([k]) => (S.day === 0 && k !== "over") || k === "all" || act.some(a => a.type === k)).map(([k, l]) => [k, S.day > 1 && k === "tomorrow" ? "Not set" : l]).map(([k, l]) => <Chip key={k} value={k} size="xs">{l} {k === "all" ? act.length : act.filter(a => a.type === k).length}</Chip>)}</Group></Chip.Group>
    {groups(list).map(g => { const id = idByName(g.name); return <Paper key={g.name} bg={c.bg} p="xs">
      <Group justify="space-between" align="flex-start"><div><Text size="sm" fw={700}>{g.name}</Text><Text size="xs" c="dimmed">{ALL[id]?.sub}</Text></div><Anchor component="button" size="sm" onClick={() => go(storeRoute(id))} aria-label={"View " + g.name}>View</Anchor></Group>
      <Stack gap={6} mt="xs">{g.items.map(a => <Group key={a.t} gap="xs" wrap="nowrap"><Prio p={a.p} /><Text size="xs">{a.t}</Text></Group>)}</Stack></Paper>; })}
    {!list.length && <Text size="sm" c="dimmed">No notifications of this type</Text>}
  </Frame>;
}

const thError = (v, i) => { const t = String(v).trim();
  if (D.thresholds[i][2] === "time") return /^([01]?\d|2[0-3]):[0-5]\d$/.test(t) ? null : "Use HH:MM";
  if (i === 2) return normError(t);
  return t === "" || isNaN(+t) || +t < 0 ? "Enter a number" : null; };
export function SettingsDrawer({ account, onClose }) {
  const S = useApp();
  const init = () => ({ lim: 100 - +S.app.prot, th: S.app.th.slice(), thp: S.app.thp.slice(), shw: S.app.shw.slice() });
  const [base] = useState(init), [st, setSt] = useState(init), [ask, setAsk] = useState(null);
  const dirty = JSON.stringify(st) !== JSON.stringify(base);
  const [incl, setIncl] = useState(false);
  const limBad = account ? pctBad(st.lim) : null;
  const own = Object.entries(S.storeSet).filter(([, x]) => x.lim !== undefined).map(([k, x]) => ({ id: +k, lim: x.lim }));
  const bad = !!limBad || st.th.some((v, i) => st.shw[i] && thError(v, i));
  const changed = account && !limBad && st.lim !== base.lim;
  const impact = changed ? thImpact(+S.app.prot, 100 - st.lim, incl) : null;
  const patch = (key, i, v) => setSt(o => ({ ...o, [key]: o[key].map((x, j) => j === i ? v : x) }));
  const apply = () => {
    const prev = { ...S.app }, prevStores = Object.fromEntries(Object.entries(S.storeSet).map(([k, x]) => [k, { ...x }]));
    S.app = { prot: String(100 - st.lim), th: st.th, thp: st.thp, shw: st.shw, touched: true };
    if (changed && incl) own.forEach(o => { delete S.storeSet[o.id].lim; });
    bump(); onClose();
    undoToast(changed ? `Closing threshold changed from ${base.lim}% to ${st.lim}%` : `${account ? "Settings" : "Notification settings"} saved for all your stores`, () => { S.app = prev; S.storeSet = prevStores; });
  };
  const close = () => dirty ? later(() => setAsk("discard")) : onClose();
  return <>
    <Frame title={account ? "Settings · All your stores" : "Notification settings · All your stores"} onClose={close}
      footer={<><Button variant="default" onClick={close}>Cancel</Button><Button disabled={!dirty || bad} onClick={() => changed ? setAsk("confirm") : apply()}>Save changes</Button></>}>
      {account && <div><Title order={6} mb="xs">Capacity</Title>
        <Group justify="space-between" wrap="nowrap" align="flex-start"><div><Text size="sm">Marketplace closing threshold, %</Text><Text size="xs" c="dimmed">Marketplaces close when more than this share of capacity is used.</Text></div>
          <NumberInput w={90} min={0} max={100} clampBehavior="none" allowDecimal={false} allowNegative={false} error={!!limBad} value={st.lim} aria-label="Marketplace closing threshold, %" onChange={v => setSt(o => ({ ...o, lim: v }))} /></Group>
        {limBad && <Text size="xs" c={c.red} mt={4} role="alert">{limBad}</Text>}
        {impact && <Text size="xs" c={c.orange} mt={4} role="status">{impactText(impact)}</Text>}</div>}
      <div><Title order={6}>Notifications</Title><Text size="xs" c="dimmed">Manage active notifications, trigger thresholds and priority levels.</Text></div>
      <Table horizontalSpacing={4}><Table.Thead><Table.Tr>{["Notification type", "Threshold", "Priority", "Show"].map(h => <Table.Th key={h}><Text size="xs" c="dimmed">{h}</Text></Table.Th>)}</Table.Tr></Table.Thead>
        <Table.Tbody>{D.thresholds.map((t, i) => <Table.Tr key={t[0]}>
          <Table.Td><Text size="sm">{t[0]}</Text><Text size="xs" c="dimmed">{t[4]}</Text>{t[0] === "Slow preparation" && <Anchor component="button" size="xs" fw={600} onClick={() => dirty ? setAsk("leave") : go("r21/pick")}>Restrict orders</Anchor>}</Table.Td>
          <Table.Td w={80}><TextInput value={st.th[i]} disabled={!st.shw[i]} inputMode="decimal" aria-label={t[0] + " threshold"} error={st.shw[i] ? thError(st.th[i], i) : null} onChange={e => patch("th", i, e.currentTarget.value)} /></Table.Td>
          <Table.Td w={110}><Select data={["High", "Medium", "Low"]} value={st.thp[i]} allowDeselect={false} disabled={!st.shw[i]} aria-label={t[0] + " priority"} onChange={v => patch("thp", i, v)} /></Table.Td>
          <Table.Td w={40}><Switch checked={st.shw[i]} aria-label={"Show " + t[0]} onChange={e => patch("shw", i, e.currentTarget.checked)} /></Table.Td></Table.Tr>)}</Table.Tbody></Table>
    </Frame>
    <Discard opened={ask === "discard"} onKeep={() => setAsk(null)} onDiscard={onClose} />
    <Modal opened={ask === "leave"} onClose={() => setAsk(null)} title="Discard changes?">
      <Text size="sm">Your settings haven't been saved. Opening order restriction will discard them.</Text><Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setAsk(null)}>Keep editing</Button><Button onClick={() => go("r21/pick")}>Discard and continue</Button></Group></Modal>
    <Modal opened={ask === "confirm"} onClose={() => setAsk(null)} title={`Change marketplace closing threshold from ${base.lim}% to ${st.lim}%?`}>
      {impact && <Text size="sm">{impact.n} slots in {impact.m} stores will {impact.close ? "close" : "reopen"} for marketplaces. </Text>}
      {own.length > 0 ? <Stack gap="xs" mt="sm">
        <Text size="sm">{plural(own.length, "store")} {own.length === 1 ? "has its" : "have their"} own value: {own.map(o => `${ALL[o.id].name} (${o.lim}%)`).join(", ")}.</Text>
        <Checkbox label={`Apply ${st.lim}% to ${own.length === 1 ? "it" : "them"} too`} checked={incl} onChange={e => setIncl(e.currentTarget.checked)} /></Stack>
        : <Text size="sm" mt="sm">This applies to all your stores.</Text>}
      <Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setAsk(null)}>Cancel</Button><Button onClick={apply}>{own.length && !incl ? "Apply" : "Apply to all stores"}</Button></Group></Modal>
  </>;
}

export function StoreSettingsDrawer({ id, onClose }) {
  const S = useApp();
  const cur = S.storeSet[id] || {}, defLim = 100 - +S.app.prot, defNorm = +S.app.th[2];
  const [base] = useState({ lim: +(cur.lim ?? defLim), norm: +(cur.norm ?? defNorm) });
  const [v, setV] = useState(base);
  const limBad = NOMK.includes(id) ? null : pctBad(v.lim), normBad = normError(v.norm);
  const dirty = v.lim !== base.lim || v.norm !== base.norm, bad = !!(limBad || normBad);
  const [ask, setAsk] = useState(false);
  const close = () => dirty ? later(() => setAsk(true)) : onClose();
  const save = () => {
    const prev = S.storeSet[id] ? { ...S.storeSet[id] } : null, next = { ...cur, ...v };
    if (+next.norm === defNorm) delete next.norm;
    if (+next.lim === defLim) delete next.lim;
    S.storeSet[id] = next; bump(); onClose();
    undoToast(`Settings saved for ${ALL[id].name}`, () => { if (prev) S.storeSet[id] = prev; else delete S.storeSet[id]; });
  };
  const impact = !NOMK.includes(id) && !limBad && +v.lim !== +base.lim ? storeImpact(id, +base.lim, +v.lim) : null;
  const row = (label, value, def, input, error, reset, note) => <Group justify="space-between" wrap="nowrap" py="xs" style={{ borderBottom: "1px solid var(--mantine-color-gray-2)" }}>
    <Stack gap="xs" align="flex-start"><Text size="sm">{label}</Text>
      <Text size="xs" c="dimmed">Account default: {def}</Text>
      {value !== "" && +value !== def && <Anchor component="button" size="xs" fw={600} onClick={reset}>Use account default</Anchor>}
      {error && <Text size="xs" c={c.red} role="alert">{error}</Text>}
      {note && <Text size="xs" c={c.orange} role="status">{note}</Text>}</Stack>{input}</Group>;
  return <><Frame title="Settings" onClose={close} footer={<><Button variant="default" onClick={close}>Cancel</Button><Button disabled={!dirty || bad} onClick={save}>Save changes</Button></>}>
    <Stack gap="xl">
    {storeName(id)}
    {!NOMK.includes(id) && <div>
      <Title order={6}>Capacity</Title>
      {row("Marketplace closing threshold, %", v.lim, defLim, <NumberInput w={90} min={0} max={100} clampBehavior="none" allowDecimal={false} allowNegative={false} error={!!limBad} value={v.lim} aria-label="Marketplace closing threshold, %" onChange={lim => setV(o => ({ ...o, lim }))} />, limBad, () => setV(o => ({ ...o, lim: defLim })), impact)}
    </div>}
    <div><Title order={6}>Norms</Title>
    {row("Prep time norm, min/item", v.norm, defNorm, <NumberInput w={90} min={NORM_MIN} max={NORM_MAX} clampBehavior="none" allowNegative={false} step={0.1} decimalScale={1} error={!!normBad} value={v.norm} aria-label="Prep time norm, min/item" onChange={norm => setV(o => ({ ...o, norm }))} />, normBad, () => setV(o => ({ ...o, norm: defNorm })))}
    </div></Stack>
  </Frame><Discard opened={ask} onKeep={() => setAsk(false)} onDiscard={onClose} /></>;
}

export function RestrictionDrawer({ id, onClose }) {
  const S = useApp();
  const [picked, setPicked] = useState(null), [dirty, setDirty] = useState(false), [ask, setAsk] = useState(null);
  const store = id ?? (picked === null ? null : +picked);
  const close = () => dirty ? later(() => setAsk({ then: onClose })) : onClose();
  const pick = v => { if (v === picked) return; const then = () => { setDirty(false); setPicked(v); setAsk(null); }; dirty ? setAsk({ then }) : then(); };
  return <><Frame title="Order restriction" onClose={close} footer={store === null && <><Button variant="default" onClick={close}>Cancel</Button><Button disabled>Save changes</Button></>} bare={store !== null}>
    {id === undefined && <Select label="Store" placeholder="Select a store" required searchable allowDeselect={false} data={ALL.slice(0, 10).map(s => ({ value: String(s.id), label: `${s.name} · ${subOf(s)}` }))} value={picked} onChange={pick} />}
    {id !== undefined && storeName(id)}
    {store === null ? <Text size="sm" c="dimmed">Choose a store to set its order restriction.</Text> : <Restriction key={store} id={store} onDirty={setDirty} onSaved={onClose} onClose={close} />}
  </Frame><Discard opened={!!ask} onKeep={() => setAsk(null)} onDiscard={() => ask.then()} /></>;
}

function Restriction({ id, onDirty, onSaved, onClose }) {
  const S = useApp();
  const saved = S.storeSet[id]?.restrict || { on: true, q: 20, resumed: false };
  const [on, setOn] = useState(saved.on), [q, setQ] = useState(saved.q), [ask, setAsk] = useState(false);
  const dirty = on !== saved.on || q !== saved.q;
  useEffect(() => { onDirty(dirty); }, [dirty]);
  const write = next => { const prev = S.storeSet[id]?.restrict; S.storeSet[id] = { ...S.storeSet[id], restrict: next }; bump(); return () => { S.storeSet[id] = { ...S.storeSet[id], restrict: prev }; }; };
  const row = (label, help, ctl) => <Group justify="space-between" wrap="nowrap"><div><Text size="sm">{label}</Text><Text size="xs" c="dimmed">{help}</Text></div>{ctl}</Group>;
  return <>
    <Text size="sm" c="dimmed">Restrict new orders automatically when prep time is above the limit and a backlog builds, instead of letting the queue snowball.</Text>
    {saved.resumed ? <Alert color="blue">Orders resumed</Alert> : !saved.on ? <Alert color="gray">Automatic restriction is off</Alert> : <Warn color={c.orange} title="Orders restricted">Prep time is above the limit and a backlog is building.</Warn>}
    {row("Restrict new orders automatically", "Applies while the backlog is above the limit", <Switch checked={on} onChange={e => setOn(e.currentTarget.checked)} aria-label="Restrict new orders automatically" />)}
    {row("Resume when queue is under", "Queue size (orders)", <NumberInput w={90} min={0} value={q} onChange={setQ} disabled={!on} error={on && q === ""} aria-label="Resume when queue is under" />)}
    {on && q === "" && <Text size="xs" c={c.red} role="alert">Enter a number</Text>}
    {!saved.resumed && saved.on && row("Manual override", "Resume orders now, ignoring the rule", <Button variant="outline" onClick={() => setAsk(true)}>Resume orders now</Button>)}
    <Group justify="flex-end" pt="md" mt="auto" style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid #e9ecef" }}>
      <Button variant="default" onClick={onClose}>Cancel</Button>
      <Button disabled={!dirty || q === ""} onClick={() => { const undo = write({ on, q, resumed: false }); onSaved(); undoToast(`Order restriction saved for ${ALL[id].name}`, undo); }}>Save changes</Button></Group>
    <Modal opened={ask} onClose={() => setAsk(false)} title={`Resume orders at ${ALL[id].name} now?`}>
      <Text size="sm">New orders are accepted straight away, even though the backlog is still building.</Text>
      <Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setAsk(false)}>Cancel</Button><Button onClick={() => { const undo = write({ ...saved, resumed: true }); setAsk(false); undoToast(`Orders resumed at ${ALL[id].name}`, undo); }}>Resume orders</Button></Group></Modal>
  </>;
}

export function TimeslotDrawer({ id, slot, noMk, onClose, onStoreSettings, onEdit, onSlot, editing }) {
  const S = useApp();
  const m = buildModel(id), at = Math.min(slot, m.slots.length - 1), s = m.slots[at], used = s.used ?? s.cap - s.av, over = used - s.cap, none = !s.cap, q = s.cap ? (s.fc - s.cap) * 100 / s.cap : 0, vs = Math.sign(q) * Math.round(Math.abs(q)), collect = m.collect, hide = noMk || NOMK.includes(id);
  const kind = collect ? "Collect" : internalType(s, S.day), own = hide ? { [kind]: total(s.internal) + total(s.market) } : s.internal, mk = hide ? {} : s.market;
  const it = total(own), mt = total(mk), ip = Math.round(it / Math.max(1, it + mt) * 100), util = pct(used, s.cap);
  const edit = (k, label) => <Anchor component="button" size="sm" onClick={() => onEdit(m, at, k)} aria-label={`Edit ${label}, ${s.r}`}>Edit</Anchor>;
  const arrow = (d, label, Icon) => <ActionIcon variant="subtle" color="gray" size="sm" aria-label={label} disabled={at + d < 0 || at + d >= m.slots.length} onClick={() => onSlot(at + d)}><Icon size={16} /></ActionIcon>;
  const rows = entries => <Table striped horizontalSpacing="xs"><Table.Tbody>{entries.map(([k, v]) => <Table.Tr key={k}><Table.Td>{k}</Table.Td><Table.Td ta="right" fw={700}>{v}</Table.Td></Table.Tr>)}</Table.Tbody></Table>;
  const w = hide ? { [kind]: 1 } : { [kind]: 43, ...Object.fromEntries(Object.entries(D.partners[S.day > 0 ? "next" : "today"]).map(([k, x]) => [k, x * 29])) }, ws = total(w);
  const fc = Object.keys(w).map(k => Math.floor(s.fc * w[k] / ws)); for (let i = 0, left = s.fc - fc.reduce((a, b) => a + b, 0); left > 0; i++, left--) fc[i % fc.length]++;
  const group = (color, label, o) => <div><Group gap="xs" mb={4}><span style={{ width: 10, height: 10, borderRadius: 10, background: color }} /><Text size="sm" fw={700}>{label} ({total(o)})</Text></Group>{rows(Object.entries(o))}</div>;
  return <Frame title={"Time slot details: " + s.r} onClose={onClose} esc={!editing} extra={<Group gap={4}>{arrow(-1, "Previous time slot", IconChevronLeft)}{arrow(1, "Next time slot", IconChevronRight)}</Group>} footer={<Button variant="default" onClick={onClose}>Close</Button>}>
    <Text size="sm" c="dimmed">{ALL[id].name} · {S.day ? dayLabel() : "Today"} · {collect ? "Collect" : "Delivery"}</Text>
    <Group gap="xs" align="baseline"><Title order={3}>{s.cap ? util + "%" : "—"}</Title><Text size="xs" c="dimmed">Capacity use</Text></Group>
    {!none && over > 0 && <Text size="sm" c={c.red} mt={-12}>{s.cap ? vsText(used, s.cap) : `${plural(over, "order")} over capacity`}</Text>}
    {none && <Warn color={c.red} title="No capacity set"><Stack gap="xs" align="flex-start"><Text size="sm">This slot takes no orders.{s.fc > 0 ? ` ${plural(s.fc, "order")} ${s.fc === 1 ? "is" : "are"} forecast.` : ""}</Text><Button size="xs" onClick={() => onEdit(m, at, "fp")}>Set capacity</Button></Stack></Warn>}
    {rows([["Total capacity (Orders)", none ? 0 : <Group gap="sm" justify="flex-end">{edit("fp", "Fulfilment capacity")}{s.cap}</Group>], ...(collect ? [] : [["Delivery limit", none ? 0 : <Group gap="sm" justify="flex-end">{edit("dp", "Delivery limit")}{s.lim}</Group>]]), ["Committed", s.com], [collect ? "Available" : "Available up to delivery limit", s.av], ["Forecast", vs > 0 ? <Group gap="sm" justify="flex-end"><Text size="xs" fw={400} c={c.red}>{vsText(s.fc, s.cap)}</Text>{s.fc}</Group> : s.fc]])}
    {[["fp", "Fulfilment capacity"], ["dp", "Delivery limit"]].map(([k, label]) => { const key = editKey(collect, id, at), h = S.hist[histKey(k, key)]; if (!h) return null;
      const now = k === "fp" ? s.cap : s.lim, all = []; for (let x = h; x; x = x.prev) all.push(x);
      return <Alert key={k} color="blue" title={`${label} changed from ${h.from} to ${h.to}`}><Stack gap={4} align="flex-start">{all.map((x, n) => <Group key={n} gap="xs">
        <Text size="sm">{n ? `${x.from} → ${x.to} · ` : ""}{x.reason} · You, {x.at}</Text>
        {x.from !== now && <Anchor component="button" size="sm" aria-label={`Restore ${label} to ${x.from}`} onClick={() => saveLimit(k, { S, list: [{ key, from: now, to: x.from }] }, label, "Restored")}>Restore {x.from}</Anchor>}</Group>)}</Stack></Alert>; })}
    {!collect && <><Title order={6} fz="md" fw={600} lh="md" ff="var(--mantine-font-family)">Orders committed by type</Title>
      {s.com ? <><Progress.Root size={22}><Progress.Section value={ip} color={c.internal}><Progress.Label>{ip}%</Progress.Label></Progress.Section>{mt > 0 && <Progress.Section value={100 - ip} color={c.orange}><Progress.Label>{100 - ip}%</Progress.Label></Progress.Section>}</Progress.Root>
        {group(c.internal, "Internal", own)}{!hide && group(c.orange, "Marketplace", mk)}</> : <Text size="sm" c="dimmed">No committed orders in this time slot</Text>}
      {!hide && none && <Text size="sm" c={c.red}>Marketplaces are closed: no capacity.</Text>}
      {!hide && s.cap > 0 && !slotClosed(s, id) && <Warn color={c.green} title="Marketplaces open"><Stack gap={4} align="flex-start"><Text size="sm">They close at {mkLimit(id)}% full.</Text><Anchor component="button" size="sm" onClick={onStoreSettings}>Change threshold for this store</Anchor></Stack></Warn>}
      {!hide && s.cap > 0 && slotClosed(s, id) && <Warn color={c.orange} title={`Marketplaces closed at ${mkLimit(id)}% full`}><Anchor component="button" size="sm" onClick={onStoreSettings}>Change threshold for this store</Anchor></Warn>}
      {s.fc > 0 && <><Title order={6} fz="md" fw={600} lh="md" ff="var(--mantine-font-family)">Orders forecast</Title>{group(c.internal, "Internal", { [kind]: fc[0] })}{!hide && group(c.orange, "Marketplace", Object.fromEntries(Object.keys(w).slice(1).map((k, i) => [k, fc[i + 1]])))}</>}</>}
  </Frame>;
}

export function EditModal({ edit, onClose }) {
  const S = useApp();
  const narrow = useMediaQuery("(max-width: 760px)");
  const { m, i, kind } = edit, s = m.slots[i], dp = kind === "dp";
  const per = m.slots.length === 16 ? 8 : 4, sh = Math.floor(i / per), span = r => range(m.slots[r[0]].r.split("–")[0] + "–" + m.slots[r[1]].r.split("–")[1]);
  const [scope, setScope] = useState("one");
  const idx = m.slots.map((x, j) => j).filter(j => scope === "one" ? j === i : (scope === "day" || Math.floor(j / per) === sh) && (m.closed || m.slots[j].cap > 0 || m.slots[j].locked));
  const limitOf = x => dp ? x.cap : x.max, max = Math.max(...idx.map(j => limitOf(m.slots[j])));
  const nv = j => Math.min(+v, limitOf(m.slots[j])), now = j => dp ? m.slots[j].lim : m.slots[j].cap;
  const title = dp ? "Delivery limit" : "Fulfilment capacity";
  const [v, setV] = useState(dp ? s.lim : s.cap), [reason, setReason] = useState(null);
  const bad = v === "" ? "Enter a number" : !Number.isInteger(+v) || v < 0 ? "Enter a whole number" : v > max ? "Max " + max + (dp ? " (Fulfilment capacity)" : "") : null;
  // Orders already committed above the new capacity stay booked: say how many before Save
  const used = s.used ?? s.cap - s.av;
  const overs = !dp && !bad ? idx.map(j => (m.slots[j].used ?? m.slots[j].cap - m.slots[j].av) - nv(j)).filter(n => n > 0) : [], over = overs.reduce((a, b) => a + b, 0);
  // Show everything Save will change. A new capacity can move the delivery limit too, so work it out with the real model
  const valid = !bad && v !== "";
  let after = null;
  if (!dp && valid) {
    const keys = idx.map(j => editKey(m.collect, m.id, j)), saved = keys.map(k => [k, k in S.fp, S.fp[k]]);
    keys.forEach((k, n) => { S.fp[k] = String(nv(idx[n])); });
    after = buildModel(m.id, m.collect ? "Collect" : "All").slots;
    saved.forEach(([k, had, x]) => { if (had) S.fp[k] = x; else delete S.fp[k]; });
  }
  const lims = !!after && !m.collect && idx.some(j => after[j].lim !== m.slots[j].lim);
  const booked = j => m.slots[j].used ?? m.slots[j].cap - m.slots[j].av;
  const under = dp && valid ? idx.map(j => booked(j) - nv(j)).filter(n => n > 0) : [], above = under.reduce((a, b) => a + b, 0);
  const change = (from, to) => from === to ? <Text size="sm" c="dimmed">{from}</Text> : <Text size="sm">{from} → <b>{to}</b></Text>;
  const capped = valid ? idx.filter(j => nv(j) < +v) : [];
  const changed = valid ? idx.filter(j => nv(j) !== now(j)) : [], ok = changed.length > 0 && !!reason;
  const save = e => { e.preventDefault(); if (!ok) return;
    saveLimit(kind, { S, list: changed.map(j => ({ key: editKey(m.collect, m.id, j), from: now(j), to: nv(j) })) }, title, reason); onClose(); };
  return <Modal opened onClose={onClose} title={"Edit " + title} size="sm" closeButtonProps={{ "aria-label": "Close" }}>
    <form onSubmit={save}><Stack gap="sm"><div><Text size="sm" fw={600}>{ALL[m.id].name} · {S.day ? dayLabel() : "Today"} · {m.collect ? "Collect" : "Delivery"}</Text><Text size="sm">Time slot {range(s.r)}.</Text></div>
      <Group gap="sm" align="flex-start" wrap="nowrap">
        <NumberInput label="Orders" w={120} value={v} onChange={setV} error={!!bad} aria-describedby="edit-max" allowDecimal={false} allowNegative={false} data-autofocus />
        <Group gap={4} h={36} mt={22} wrap="nowrap"><Text id="edit-max" size="xs" c="dimmed">max {max}</Text>
          {!dp && <Tooltip multiline w={240} position={narrow ? "top-end" : "right"} withArrow events={{ hover: true, focus: true, touch: true }} label="Each slot can be raised to 10% over its planned capacity, rounded up to 50, and always to at least 100. The delivery limit is set separately.">
            <ActionIcon variant="subtle" color="gray" size="sm" aria-label="Why is there a max?"><IconInfoCircle size={16} /></ActionIcon></Tooltip>}</Group>
      </Group>
      {bad && <Text size="xs" c={c.red} role="alert">{bad}</Text>}
      {!dp && <Text size="xs" c="dimmed">1 picker ≈ {Math.round(perFte(m.id) / per)} orders per slot</Text>}
      <Select label="Apply to" data={[{ value: "one", label: "This slot only" }, { value: "shift", label: `Shift ${sh ? "B" : "A"} (${span([sh * per, Math.min(m.slots.length, sh * per + per) - 1])})` }, { value: "day", label: `All day (${span([0, m.slots.length - 1])})` }]} value={scope} onChange={setScope} allowDeselect={false} />
      {over > 0 && <Warn color={c.red} title={`${plural(over, "order")} over capacity${overs.length > 1 ? ` in ${overs.length} slots` : ""}`}><Text size="sm">{idx.length > 1 ? "Committed orders above the new capacity stay booked, and those slots take no new orders." : `${used} orders are already committed. All of them stay booked, and the slot takes no new orders.`}</Text></Warn>}
      {valid && idx.length > 1 && <div><Text size="xs" c="dimmed" mb={4}>{plural(changed.length, "slot")} change{changed.length === 1 ? "s" : ""}</Text><ScrollArea.Autosize mah={190} type="auto" offsetScrollbars viewportProps={{ tabIndex: 0, "aria-label": "Slot changes" }}><Table striped stickyHeader horizontalSpacing="xs" verticalSpacing={4}><Table.Thead><Table.Tr><Table.Th>Time slot</Table.Th><Table.Th>{dp ? "Delivery limit" : "Capacity"}</Table.Th>{lims && <Table.Th>Delivery limit</Table.Th>}</Table.Tr></Table.Thead>
        <Table.Tbody>{idx.map(j => <Table.Tr key={j}><Table.Td><Text size="sm">{range(m.slots[j].r)}</Text></Table.Td><Table.Td>{change(now(j), nv(j))}</Table.Td>{lims && <Table.Td>{change(m.slots[j].lim, after[j].lim)}</Table.Td>}</Table.Tr>)}</Table.Tbody></Table></ScrollArea.Autosize></div>}
      {idx.length === 1 && lims && <Warn color={c.orange} title="Delivery limit changes too"><Text size="sm">{s.lim} → {after[i].lim}</Text></Warn>}
      {above > 0 && <Warn color={c.red} title={`${plural(above, "order")} above this limit${under.length > 1 ? ` in ${under.length} slots` : ""}`}><Text size="sm">{idx.length > 1 ? "Committed orders above the new limit stay booked, and those slots take no new deliveries." : `${used} orders are already committed. All of them stay booked, and the slot takes no new deliveries.`}</Text></Warn>}
      {capped.length > 0 && <Text size="xs" c="dimmed">{capped.length > 2 ? `${capped.length} slots stop at their maximum.` : `${capped.map(j => `${range(m.slots[j].r)} stops at ${nv(j)}`).join(", ")}: the most ${capped.length > 1 ? "these slots allow" : "this slot allows"}.`}</Text>}
      <Select label="Reason" placeholder="Select a reason" required data={REASONS} value={reason} onChange={setReason} />
      <Group justify="flex-end" mt="sm"><Button variant="default" onClick={onClose}>Cancel</Button><Button type="submit" disabled={!ok}>Save</Button></Group>
    </Stack></form></Modal>;
}

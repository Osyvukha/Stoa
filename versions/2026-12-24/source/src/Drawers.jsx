import { useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Drawer, Modal, Stack, Group, Text, Title, Button, Chip, Paper, Anchor, NumberInput, Select, Switch, TextInput, Progress, Table, Alert, Badge, Tooltip, ActionIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconSettings, IconInfoCircle } from "@tabler/icons-react";
import { Prio } from "./Notifications.jsx";
import { groups, countLabel, idByName } from "./AllStores.jsx";
import { subOf } from "./Store.jsx";
import { go, bump, useApp, storeRoute } from "./store.js";
import { c } from "./theme.js";
import { D, ALL, NOMK, DEL_MAX, REASONS, range, total, pct, activeAlerts, buildModel, slotClosed, mkLimit, thImpact, impactText } from "./model.js";

export const toast = message => notifications.show({ message, autoClose: 5000 });
const Frame = ({ title, onClose, footer, children, extra }) => <Drawer opened onClose={onClose} title={<Group gap="md"><Text fw={600}>{title}</Text>{extra}</Group>} closeButtonProps={{ "aria-label": "Close" }}
  styles={{ content: { display: "flex", flexDirection: "column" }, body: { flex: 1, display: "flex", flexDirection: "column" } }}>
  <Stack gap="md" style={{ flex: 1 }}>{children}</Stack>
  {footer && <Group justify="flex-end" pt="md" style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid #e9ecef" }}>{footer}</Group>}
</Drawer>;

export function AlertsDrawer({ onClose }) {
  const small = useMediaQuery("(max-width: 760px)");
  const [f, setF] = useState("all");
  const act = activeAlerts(), list = act.filter(a => f === "all" || a.type === f);
  return <Frame title={countLabel(act)} onClose={onClose} extra={small ? <ActionIcon variant="subtle" aria-label="Settings" onClick={() => go("r20/thresholds")}><IconSettings size={18} /></ActionIcon>
    : <Button variant="subtle" size="compact-sm" leftSection={<IconSettings size={16} />} onClick={() => go("r20/thresholds")}>Settings</Button>}>
    <Chip.Group value={f} onChange={setF}><Group gap="xs">{D.alertTypes.map(([k, l]) => <Chip key={k} value={k} size="xs">{l} {k === "all" ? act.length : act.filter(a => a.type === k).length}</Chip>)}</Group></Chip.Group>
    {groups(list).map(g => { const id = idByName(g.name); return <Paper key={g.name} bg={c.bg} p="xs">
      <Group justify="space-between" align="flex-start"><div><Text size="sm" fw={700}>{g.name}</Text><Text size="xs" c="dimmed">{ALL[id]?.sub}</Text></div><Anchor component="button" size="sm" onClick={() => go(storeRoute(id))} aria-label={"View " + g.name}>View</Anchor></Group>
      <Stack gap={6} mt="xs">{g.items.map(a => <Group key={a.t} gap="xs" wrap="nowrap"><Prio p={a.p} /><Text size="xs">{a.t}</Text></Group>)}</Stack></Paper>; })}
    {!list.length && <Text size="sm" c="dimmed">No notifications of this type</Text>}
  </Frame>;
}

const thBad = (v, i) => D.thresholds[i][2] === "time" ? !/^([01]?\d|2[0-3]):[0-5]\d$/.test(String(v).trim()) : String(v).trim() === "" || isNaN(+v) || +v < 0;
export function SettingsDrawer({ account, onClose }) {
  const S = useApp();
  const init = () => ({ lim: 100 - +S.app.prot, th: S.app.th.slice(), thp: S.app.thp.slice(), shw: S.app.shw.slice() });
  const [base] = useState(init), [st, setSt] = useState(init), [ask, setAsk] = useState(null);
  const dirty = JSON.stringify(st) !== JSON.stringify(base);
  const bad = st.lim === "" || st.th.some((v, i) => st.shw[i] && thBad(v, i));
  const changed = account && st.lim !== "" && st.lim !== base.lim;
  const impact = changed ? thImpact(+S.app.prot, 100 - st.lim) : null;
  const patch = (key, i, v) => setSt(o => ({ ...o, [key]: o[key].map((x, j) => j === i ? v : x) }));
  const apply = () => {
    const prev = { ...S.app };
    S.app = { prot: String(100 - st.lim), th: st.th, thp: st.thp, shw: st.shw, touched: true }; bump(); onClose();
    if (changed) { const id = "th"; notifications.show({ id, autoClose: 8000, message: <Group justify="space-between"><Text size="sm">Closing threshold changed from {base.lim}% to {st.lim}%</Text><Anchor component="button" size="sm" onClick={() => { S.app = prev; bump(); notifications.hide(id); }}>Undo</Anchor></Group> }); }
    else toast("Settings saved");
  };
  const close = () => dirty ? setAsk("discard") : onClose();
  return <>
    <Frame title={account ? "Settings · All your stores" : "Notification settings · All your stores"} onClose={close}
      footer={<><Button variant="default" onClick={close}>Cancel</Button><Button disabled={!dirty || bad} onClick={() => changed ? setAsk("confirm") : apply()}>Save changes</Button></>}>
      {account && <div><Title order={6} mb="xs">Capacity</Title>
        <Group justify="space-between" wrap="nowrap" align="flex-start"><div><Text size="sm">Marketplace closing threshold, %</Text><Text size="xs" c="dimmed">Marketplaces close when more than this share of capacity is used.</Text></div>
          <NumberInput w={90} min={0} max={100} clampBehavior="strict" allowDecimal={false} value={st.lim} aria-label="Marketplace closing threshold, %" onChange={v => setSt(o => ({ ...o, lim: v }))} /></Group>
        {impact && <Text size="xs" c={c.orange} mt={4} role="status">{impactText(impact)}</Text>}</div>}
      <div><Title order={6}>Notifications</Title><Text size="xs" c="dimmed">Manage active notifications, trigger thresholds and priority levels.</Text></div>
      <Table horizontalSpacing={4}><Table.Thead><Table.Tr>{["Notification type", "Threshold", "Priority", "Show"].map(h => <Table.Th key={h}><Text size="xs" c="dimmed">{h}</Text></Table.Th>)}</Table.Tr></Table.Thead>
        <Table.Tbody>{D.thresholds.map((t, i) => <Table.Tr key={t[0]}>
          <Table.Td><Text size="sm">{t[0]}</Text><Text size="xs" c="dimmed">{t[4]}</Text>{t[0] === "Slow preparation" && <Anchor component="button" size="xs" fw={600} onClick={() => go("r21/restriction")}>Restrict orders</Anchor>}</Table.Td>
          <Table.Td w={80}><TextInput value={st.th[i]} disabled={!st.shw[i]} inputMode="decimal" aria-label={t[0] + " threshold"} error={st.shw[i] && thBad(st.th[i], i) ? (t[2] === "time" ? "Use HH:MM" : "Number") : false} onChange={e => patch("th", i, e.currentTarget.value)} /></Table.Td>
          <Table.Td w={110}><Select data={["High", "Medium", "Low"]} value={st.thp[i]} allowDeselect={false} disabled={!st.shw[i]} aria-label={t[0] + " priority"} onChange={v => patch("thp", i, v)} /></Table.Td>
          <Table.Td w={40}><Switch checked={st.shw[i]} aria-label={"Show " + t[0]} onChange={e => patch("shw", i, e.currentTarget.checked)} /></Table.Td></Table.Tr>)}</Table.Tbody></Table>
    </Frame>
    <Modal opened={ask === "discard"} onClose={() => setAsk(null)} title="Discard changes?">
      <Text size="sm">Your notification settings haven't been saved.</Text><Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setAsk(null)}>Keep editing</Button><Button onClick={onClose}>Discard</Button></Group></Modal>
    <Modal opened={ask === "confirm"} onClose={() => setAsk(null)} title={`Change marketplace closing threshold from ${base.lim}% to ${st.lim}%?`}>
      {impact && <Text size="sm">{impact.n} slots in {impact.m} stores will {impact.close ? "close" : "reopen"} for marketplaces. This applies to all your stores.</Text>}
      <Group justify="flex-end" mt="lg"><Button variant="default" onClick={() => setAsk(null)}>Cancel</Button><Button onClick={apply}>Apply to all stores</Button></Group></Modal>
  </>;
}

export function StoreSettingsDrawer({ id, onClose }) {
  const S = useApp();
  const cur = S.storeSet[id] || {};
  const [base] = useState({ lim: +(cur.lim ?? 100 - +S.app.prot), norm: +(cur.norm || D.account.norm) });
  const [v, setV] = useState(base);
  const dirty = JSON.stringify(v) !== JSON.stringify(base), bad = v.lim === "" || v.norm === "";
  const row = (label, help, input) => <Group justify="space-between" wrap="nowrap" align="flex-start"><div><Text size="sm">{label}</Text><Text size="xs" c="dimmed">{help}</Text></div>{input}</Group>;
  return <Frame title="Settings" onClose={onClose} footer={<><Button variant="default" onClick={onClose}>Cancel</Button><Button disabled={!dirty || bad} onClick={() => { S.storeSet[id] = { ...cur, ...v }; bump(); onClose(); toast("Store settings saved"); }}>Save changes</Button></>}>
    <div><Title order={5} c="black">{ALL[id].name}</Title><Text size="sm" c="dimmed">{subOf(ALL[id])}</Text></div>
    <Title order={6}>Capacity</Title>
    {row("Marketplace closing threshold, %", "Marketplaces close when more than this share of capacity is used.", <NumberInput w={90} min={0} max={100} value={v.lim} aria-label="Marketplace closing threshold, %" onChange={lim => setV({ ...v, lim })} />)}
    <Title order={6}>Norms</Title>
    {row("Prep time norm, min/item", "Account default: " + D.account.norm, <NumberInput w={90} min={0} max={10} step={0.1} decimalScale={1} value={v.norm} aria-label="Prep time norm, min/item" onChange={norm => setV({ ...v, norm })} />)}
  </Frame>;
}

export function RestrictionDrawer({ onClose }) {
  const [on, setOn] = useState(true), [q, setQ] = useState(20), [resumed, setResumed] = useState(false);
  const dirty = !on || q !== 20;
  const row = (label, help, ctl) => <Group justify="space-between" wrap="nowrap"><div><Text size="sm">{label}</Text><Text size="xs" c="dimmed">{help}</Text></div>{ctl}</Group>;
  return <Frame title="Order restriction" onClose={onClose} footer={<><Button variant="default" onClick={onClose}>Cancel</Button><Button disabled={!dirty || q === ""} onClick={() => { onClose(); toast("Order restriction saved"); }}>Save changes</Button></>}>
    <Text size="sm" c="dimmed">Restrict new orders automatically when prep time is above the limit and a backlog builds, instead of letting the queue snowball.</Text>
    {resumed ? <Alert color="blue">Orders resumed</Alert> : <Alert color="yellow" bg={c.orangeBg} icon={<IconInfoCircle size={18} />} title="Orders restricted">Prep time is above the limit and a backlog is building.</Alert>}
    {row("Restrict new orders automatically", "Applies while the backlog is above the limit", <Switch checked={on} onChange={e => setOn(e.currentTarget.checked)} aria-label="Restrict new orders automatically" />)}
    {row("Resume when queue is under", "Queue size (orders)", <NumberInput w={90} min={0} value={q} onChange={setQ} disabled={!on} aria-label="Resume when queue is under" />)}
    {row("Manual override", "Resume orders now, ignoring the rule", <Button variant="outline" onClick={() => setResumed(true)}>Resume orders now</Button>)}
  </Frame>;
}

export function TimeslotDrawer({ id, slot, noMk, onClose }) {
  const S = useApp();
  const m = buildModel(id), s = m.slots[Math.min(slot, m.slots.length - 1)], collect = m.collect, hide = noMk || NOMK.includes(id);
  const own = hide ? { "Same day": total(s.internal) + total(s.market) } : s.internal, mk = hide ? {} : s.market;
  const it = total(own), mt = total(mk), ip = Math.round(it / Math.max(1, it + mt) * 100), util = pct(s.used ?? s.cap - s.av, s.cap);
  const rows = entries => <Table striped horizontalSpacing="xs"><Table.Tbody>{entries.map(([k, v]) => <Table.Tr key={k}><Table.Td>{k}</Table.Td><Table.Td ta="right" fw={700}>{v}</Table.Td></Table.Tr>)}</Table.Tbody></Table>;
  const w = hide ? { "Same day": 1 } : { "Same day": 43, Wolt: 17, Bolt: 6, Glovo: 6 }, ws = total(w);
  const fc = Object.keys(w).map(k => Math.floor(s.fc * w[k] / ws)); for (let i = 0, left = s.fc - fc.reduce((a, b) => a + b, 0); left > 0; i++, left--) fc[i % fc.length]++;
  const group = (color, label, o) => <div><Group gap="xs" mb={4}><span style={{ width: 10, height: 10, borderRadius: 10, background: color }} /><Text size="sm" fw={700}>{label} ({total(o)})</Text></Group>{rows(Object.entries(o))}</div>;
  return <Frame title={"Time slot details: " + s.r} onClose={onClose} footer={<Button variant="default" onClick={onClose}>Close</Button>}>
    <Group gap="xs" align="baseline"><Title order={3}>{s.cap ? util + "%" : "—"}</Title><Text size="xs" c="dimmed">Capacity use</Text></Group>
    {rows([["Total capacity (Orders)", s.cap], ["Committed", s.com], ["Available", s.av], ["Forecast", s.fc]])}
    {!collect && <><Title order={6}>Orders committed by type</Title>
      {s.com ? <><Progress.Root size={22}><Progress.Section value={ip} color={c.internal}><Progress.Label>{ip}%</Progress.Label></Progress.Section>{mt > 0 && <Progress.Section value={100 - ip} color={c.orange}><Progress.Label>{100 - ip}%</Progress.Label></Progress.Section>}</Progress.Root>
        {group(c.internal, "Internal", own)}{!hide && group(c.orange, "Marketplace", mk)}</> : <Text size="sm" c="dimmed">No committed orders in this time slot</Text>}
      {!hide && s.cap > 0 && slotClosed(s) && <Alert color="red" title={`Marketplaces closed at ${mkLimit()}% full`}><Anchor component="button" size="sm" onClick={() => go("r55/account-settings")}>Update threshold</Anchor></Alert>}
      {s.cap > 0 && s.fc > 0 && <><Title order={6}>Orders forecast</Title>{rows(Object.keys(w).map((k, i) => [k, fc[i]]))}</>}</>}
  </Frame>;
}

export function EditModal({ edit, onClose }) {
  const S = useApp();
  const narrow = useMediaQuery("(max-width: 760px)");
  const { m, i, kind } = edit, s = m.slots[i], dp = kind === "dp", max = dp ? s.cap : DEL_MAX;
  const title = dp ? "Delivery limit" : "Fulfilment capacity";
  const [v, setV] = useState(dp ? s.lim : s.cap), [reason, setReason] = useState(null);
  const bad = v === "" ? "Enter a number" : !Number.isInteger(+v) || v < 0 ? "Enter a whole number" : v > max ? "Max " + max + (dp ? " (Fulfilment capacity)" : "") : null;
  return <Modal opened onClose={onClose} title={"Edit " + title} size="sm" closeButtonProps={{ "aria-label": "Close" }}>
    <Stack gap="sm"><Text size="sm">Time slot {range(s.r)}.</Text>
      <Group gap="sm" align="flex-start" wrap="nowrap">
        <NumberInput label="Orders" w={120} value={v} onChange={setV} error={!!bad} aria-describedby="edit-max" allowDecimal={false} allowNegative={false} data-autofocus />
        <Group gap={4} h={36} mt={22} wrap="nowrap"><Text id="edit-max" size="xs" c="dimmed">max {max}</Text>
          {!dp && <Tooltip multiline w={240} position={narrow ? "top-end" : "right"} withArrow events={{ hover: true, focus: true, touch: true }} label="Max fulfilment capacity is limited by the delivery capacity set for this slot.">
            <ActionIcon variant="subtle" color="gray" size="sm" aria-label="Why is there a max?"><IconInfoCircle size={16} /></ActionIcon></Tooltip>}</Group>
      </Group>
      {bad && <Text size="xs" c={c.red} role="alert">{bad}</Text>}
      <Select label="Reason" placeholder="Select a reason" data={REASONS} value={reason} onChange={setReason} />
      <Group justify="flex-end" mt="sm"><Button variant="default" onClick={onClose}>Cancel</Button><Button disabled={!!bad || !reason} onClick={() => { (dp ? S.dp : S.fp)[(m.collect ? "c" : "") + m.id + ":" + i] = String(v); bump(); onClose(); toast(title + " saved"); }}>Save</Button></Group>
    </Stack></Modal>;
}

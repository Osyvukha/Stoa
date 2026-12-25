import { useState, Fragment } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Paper, Group, Text, Title, Anchor, Button, Table, Badge, Progress, ActionIcon, UnstyledButton, SimpleGrid, Tooltip, Box, SegmentedControl } from "@mantine/core";
import { IconChevronDown, IconChevronRight, IconChevronLeft, IconLoader, IconPencil } from "@tabler/icons-react";
import { PageHead, Body, Kpis, Gear, DateSelect } from "./Shell.jsx";
import { Prio } from "./Notifications.jsx";
import { go, bump, useApp } from "./store.js";
import { c } from "./theme.js";
import { ALL, NOMK, vsText, pct, range, buildModel, storeSummary, slotClosed, activeAlerts, sName, plural, dayLabel, editKey } from "./model.js";

export const subOf = st => NOMK.includes(st.id) ? st.sub + " · No marketplaces" : st.sub;

function Notes({ list, onOver }) {
  // collapsed by default on phones
  const small = useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });
  const [open, setOpen] = useState(!small);
  if (!list.length) return null;
  return <Paper>
    <UnstyledButton onClick={() => setOpen(!open)} aria-expanded={open}><Group gap="xs">{open ? <IconChevronDown size={18} /> : <IconChevronRight size={18} />}<Title order={2} size="h5" c="black">{list.length} notification{list.length === 1 ? "" : "s"}</Title></Group></UnstyledButton>
    {open && <SimpleGrid cols={{ base: 1, md: Math.min(3, list.length) }} mt="sm" spacing="xs">{list.map(a => <Paper key={a.t} bg={c.bg} p="xs"><Group gap="xs" wrap="nowrap"><Prio p={a.p} /><Text size="xs">{a.t}</Text>{a.type === "over" && <Anchor component="button" size="xs" fw={600} style={{ flex: "none", marginLeft: "auto" }} onClick={() => onOver(a)}>View slot</Anchor>}</Group></Paper>)}</SimpleGrid>}
  </Paper>;
}

const Strip = ({ swipe, children }) => swipe ? <div className="strip">{children}</div> : children;

function Chart({ m, open, onToggle, paged }) {
  const [page, setPage] = useState(0);
  // phones: all slots in one strip to swipe, about four and a half in view so the next one peeks in
  const small = useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });
  const size = small ? m.slots.length : 10, pages = Math.ceil(m.slots.length / size), p = Math.min(page, pages - 1), vis = m.slots.slice(p * size, p * size + size);
  const max = Math.max(1, ...m.slots.map(s => Math.max(s.cap, s.fc, s.com)));
  // scale: a round top value and its half, so bars can be read without hovering
  const mag = 10 ** Math.floor(Math.log10(max / 2)), top = 2 * mag * [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(k => k * mag * 2 >= max);
  const chip = (color, label, val, col) => <Group gap="xs" p="xs" wrap="nowrap">
    <Box w={10} h={10} bg={color} style={{ borderRadius: 10 }} />
    <Text size="xs" c={col}>{label}</Text><Text size="xs" fw={600} c={col}>{val}</Text></Group>;
  const Chevron = open ? IconChevronDown : IconChevronRight;
  return <Paper className={"chart" + (open && pages > 1 ? " paged" : "")} px="md" pt="xs" pb={open ? (pages > 1 ? 12 : 7) : 10}>
    <Group justify="space-between" mih={37} gap="sm">
      <Group gap="sm">
        <UnstyledButton onClick={onToggle} aria-expanded={open}><Group gap="sm" wrap="nowrap"><Chevron size={20} color={c.brand} /><Title order={2} size="h5" c={c.text}>Capacity vs. forecast</Title></Group></UnstyledButton>
        {open && pages > 1 && <Group gap={0} wrap="nowrap">
          <ActionIcon variant="default" disabled={!p} onClick={() => setPage(p - 1)} aria-label="Previous time slots"><IconChevronLeft size={16} /></ActionIcon>
          <Text size="xs" w={152} ta="center">{vis[0].r.split("–")[0]}–{vis.at(-1).r.split("–")[1]} · {p * size + 1}–{p * size + vis.length} of {m.slots.length}</Text>
          <ActionIcon variant="default" disabled={p === pages - 1} onClick={() => setPage(p + 1)} aria-label="Next time slots"><IconChevronRight size={16} /></ActionIcon></Group>}
      </Group>
      <Group gap="sm">{chip(c.brand, "Capacity", m.capT)}{chip(c.forecast, "Forecast", m.fcT)}{chip(c.orange, "Committed", `${m.comT} · ${m.comPct}%`, c.orange)}</Group>
    </Group>
    {open && <div className={small ? "plot swipe" : "plot"} style={small ? undefined : { gridTemplateColumns: `repeat(${vis.length}, minmax(0, 1fr))` }}>
      {[[top, 24], [top / 2, 59], [0, 94]].map(([v, y]) => <div key={y} className="tick" style={{ top: y }} aria-hidden="true"><span>{v}</span></div>)}
      <Strip swipe={small}>{vis.map((s, i) => <Tooltip key={s.r}
      position="top" offset={{ mainAxis: -(84 - Math.max(s.cap, s.fc, s.com) / top * 70) }} middlewares={{ flip: false, shift: true }}
      withArrow arrowSize={7} arrowPosition="center" color={c.tip} radius="md" px="xs" py={5} w={155} events={{ hover: true, focus: true, touch: true }}
      label={<div className="tip">{[["Capacity", s.cap, c.brand], ["Forecast", s.fc, c.forecast], ["Committed", s.com, c.orange]].map(([name, v, col]) =>
        <div key={name}><i style={{ background: col, borderColor: name === "Capacity" ? c.white : col }} /><span>{name}</span><b>{v}</b></div>)}</div>}>
      <div className="slot" tabIndex={0} aria-label={`${s.r}: capacity ${s.cap}, forecast ${s.fc}, committed ${s.com}`}>
        <div className="bars">{[[s.cap, c.brand], [s.fc, c.forecast], [s.com, c.orange]].map(([v, col], j) => <i key={j} style={{ height: v / top * 70, background: col }} />)}</div>
        <Text size="xs" c="dimmed" ta="center">{small ? s.r.replace(/:00/g, "") : s.r}</Text></div></Tooltip>)}</Strip></div>}
  </Paper>;
}

// A shift row carries the totals of its slots
function ShiftRow({ slots, mk, collect, children }) {
  const add = k => slots.reduce((n, x) => n + (x[k] || 0), 0);
  const cap = add("cap"), fc = add("fc"), com = add("com"), used = slots.reduce((n, x) => n + (x.used ?? x.cap - x.av), 0);
  const p = pct(used, cap), q = cap ? (fc - cap) * 100 / cap : 0, d = Math.sign(q) * Math.round(Math.abs(q));
  const num = v => <Text size="sm" fw={700}>{v}</Text>;
  return <Table.Tr bg={c.bg} className="shift-row">
    <Table.Td>{children}</Table.Td>
    {mk && <Table.Td />}
    <Table.Td>{num(fc)}{(cap > 0 || fc > 0) && <Text size="xs" c={d > 0 ? c.red : "dimmed"}>{cap > 0 ? vsText(fc, cap) : "No capacity"}</Text>}</Table.Td>
    <Table.Td>{num(cap)}</Table.Td>
    <Table.Td>{cap || used > 0 ? num(`${used} of ${cap}${cap ? ` · ${p}%` : ""}`) : "—"}</Table.Td>
    <Table.Td>{num(com)}</Table.Td><Table.Td>{num(add("av"))}</Table.Td>
    {!collect && <Table.Td>{num(add("lim"))}</Table.Td>}
  </Table.Tr>;
}

function SlotTable({ m, noMk, onEdit, onSlot, onService }) {
  const S = useApp(), [shut, setShutState] = useState(() => S.shut?.[m.id] || {}), setShut = v => { (S.shut ||= {})[m.id] = v; setShutState(v); };
  const mk = !noMk && !m.collect;
  const shifts = m.slots.length === 16 ? [["Shift A", "08:00 – 12:00", 0, 8], ["Shift B", "12:00 – 16:00", 8, 16]] : [["Shift A", "08:00 – 12:00", 0, 4], ["Shift B", "12:00 – 16:00", 4, 8]];
  const heads = ["Time slot", ...(mk ? ["Marketplaces"] : []), "Orders forecast", "Fulfilment capacity", "Capacity use", "Committed orders", "Free capacity", ...(m.collect ? [] : ["Delivery limit"])];
  const val = (s, i, kind) => {
    if (!s.cap && !s.locked && (kind === "dp" || !m.closed)) return "0";
    const label = kind === "dp" ? "Delivery limit" : "Fulfilment capacity", h = S.hist[kind + ":" + editKey(m.collect, m.id, i)];
    const link = <Anchor component="button" size="sm" onClick={() => onEdit(i, kind)} aria-label={`${kind === "dp" ? s.lim : s.cap}, edit ${label}, ${s.r}`}>{kind === "dp" ? s.lim : s.cap}</Anchor>;
    if (!h) return link;
    let first = h; while (first.prev) first = first.prev;
    const note = `Was ${h.from} · ${h.reason} · You, ${h.at}${first !== h ? ` · First value ${first.from}` : ""}`;
    return <Group gap={4} wrap="nowrap">{link}<Tooltip label={note} withArrow multiline w={220} events={{ hover: true, focus: true, touch: true }}><ActionIcon variant="subtle" color="gray" size="sm" aria-label={`${label} changed. ${note}`}><IconPencil size={14} /></ActionIcon></Tooltip></Group>;
  };
  return <Paper>
    <Group justify="space-between" mb="lg"><Title order={2} size="h5" c={c.text}>Time slots</Title><SegmentedControl aria-label="Service" size="sm" bg={c.track} value={m.collect ? "Collect" : "All"} onChange={onService} data={[{ value: "All", label: "Delivery" }, { value: "Collect", label: "Collect" }]} /></Group>
    <Table.ScrollContainer minWidth={mk ? 1000 : 860}><Table className="slot-table" highlightOnHover>
      <Table.Thead><Table.Tr>{heads.map(h => <Table.Th key={h}>{h}</Table.Th>)}</Table.Tr></Table.Thead>
      <Table.Tbody>{shifts.map(([name, r, from, to]) => <Fragment key={name}>
        <ShiftRow slots={m.slots.slice(from, to)} mk={mk} collect={m.collect}><UnstyledButton onClick={() => setShut({ ...shut, [name]: !shut[name] })} aria-expanded={!shut[name]}><Group gap="xs">{shut[name] ? <IconChevronRight size={16} /> : <IconChevronDown size={16} />}<div><Text size="sm">{name}</Text><Text size="xs" c="dimmed">{r}</Text></div></Group></UnstyledButton></ShiftRow>
        {!shut[name] && m.slots.slice(from, to).map((s, j) => { const i = from + j, used = s.used ?? s.cap - s.av, p = pct(used, s.cap), q = s.cap ? (s.fc - s.cap) * 100 / s.cap : 0, d = Math.sign(q) * Math.round(Math.abs(q)); return <Table.Tr key={s.r} h={44}>
          <Table.Td><Anchor component="button" size="sm" data-slot={i} onClick={() => onSlot(i)}>{range(s.r)}</Anchor></Table.Td>
          {mk && <Table.Td>{slotClosed(s, m.id) ? <Badge c={c.red} bg={c.redBg}>Closed</Badge> : <Badge c={c.green} bg={c.greenBg}>Open</Badge>}</Table.Td>}
          <Table.Td><Text size="sm">{s.fc}</Text>{(s.cap > 0 || s.fc > 0) && <Text size="xs" c={d > 0 ? c.red : "dimmed"}>{s.cap > 0 ? vsText(s.fc, s.cap) : "No capacity"}</Text>}</Table.Td>
          <Table.Td>{val(s, i, "fp")}</Table.Td>
          <Table.Td>{s.cap || used > 0 ? <><Text size="sm">{used} of {s.cap}{s.cap ? ` · ${p}%` : ""}</Text><Progress.Root size="xs" mt={4} w={130}><Progress.Section value={used > s.cap ? 100 : p} color={used > s.cap ? c.red : undefined} aria-label={"Capacity use" + (s.r ? ", " + s.r : "")} /></Progress.Root>{used > s.cap && <Text size="xs" c={c.red}>{s.cap ? vsText(used, s.cap) : `${plural(used, "order")} over capacity`}</Text>}</> : "—"}</Table.Td>
          <Table.Td>{s.com}</Table.Td><Table.Td>{s.av}</Table.Td>
          {!m.collect && <Table.Td>{val(s, i, "dp")}</Table.Td>}
        </Table.Tr>; })}
      </Fragment>)}</Table.Tbody>
    </Table></Table.ScrollContainer>
  </Paper>;
}

export default function StorePage({ id, chart, noMk, half, onEdit, onSlot, onSettings }) {
  const S = useApp();
  const [open, setOpenState] = useState(() => (S.chartOpen ||= {})[id] = chart === "expanded" || !!S.chartOpen[id]), setOpen = v => { S.chartOpen[id] = v; setOpenState(v); };
  S.half = !!half;
  // KPIs and the chart cover the store as a whole: the Delivery / Collect switch only changes the grid
  const st = ALL[id], m = buildModel(id), sum = storeSummary(id), hide = noMk || NOMK.includes(id);
  const svc = v => { S.service = v; bump(); };
  const list = activeAlerts().filter(a => sName(a) === st.name);
  const kind = subOf(st).split(" · ").slice(1).join(" · ");
  return <>
    <PageHead title={`${st.sub.split(" · ")[0]}, ${st.name}`} note={kind}
      controls={<><DateSelect S={S} onChange={day => { S.day = day; bump(); }} /><Gear label="Store settings" onClick={onSettings} /></>}
      sub={<Anchor component="button" size="sm" ta="left" onClick={() => go("r19/default")} style={{ alignSelf: "flex-start" }}>&lt; All stores</Anchor>}>
      <Kpis items={sum.kpis} day={S.day} /></PageHead>
    <Body>
      <Notes list={list} onOver={a => { S.service = a.collect ? "Collect" : "All"; bump(); onSlot(a.slot); }} />
      <Chart m={sum} open={open} onToggle={() => setOpen(!open)} />
      <SlotTable m={m} noMk={hide} onService={svc} onEdit={(i, kind) => onEdit(m, i, kind)} onSlot={onSlot} />
    </Body>
  </>;
}

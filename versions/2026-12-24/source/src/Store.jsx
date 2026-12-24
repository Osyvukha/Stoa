import { useState, Fragment } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Paper, Group, Text, Title, Anchor, Button, Table, Badge, Progress, ActionIcon, UnstyledButton, SimpleGrid, Tooltip, Box, SegmentedControl } from "@mantine/core";
import { IconChevronDown, IconChevronRight, IconChevronLeft, IconLoader } from "@tabler/icons-react";
import { PageHead, Body, Kpis, Gear, DateSelect } from "./Shell.jsx";
import { Prio } from "./Notifications.jsx";
import { go, bump, useApp } from "./store.js";
import { c } from "./theme.js";
import { ALL, NOMK, pct, range, buildModel, storeSummary, slotClosed, activeAlerts, sName } from "./model.js";

export const subOf = st => NOMK.includes(st.id) ? st.sub + " · No marketplaces" : st.sub;

function Notes({ list }) {
  // collapsed by default on phones
  const small = useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });
  const [open, setOpen] = useState(!small), [pg, setPg] = useState(0);
  if (!list.length) return null;
  const pages = Math.ceil(list.length / 3), p = Math.min(pg, pages - 1);
  return <Paper>
    <Group gap="sm">
      <UnstyledButton onClick={() => setOpen(!open)} aria-expanded={open}><Group gap="xs">{open ? <IconChevronDown size={18} /> : <IconChevronRight size={18} />}<Title order={5} c="black">{list.length} notification{list.length === 1 ? "" : "s"}</Title></Group></UnstyledButton>
      {open && pages > 1 && <Group gap={4}><ActionIcon variant="default" disabled={p === 0} onClick={() => setPg(p - 1)} aria-label="Previous notifications"><IconChevronLeft size={16} /></ActionIcon>
        <ActionIcon variant="default" disabled={p === pages - 1} onClick={() => setPg(p + 1)} aria-label="Next notifications"><IconChevronRight size={16} /></ActionIcon></Group>}
    </Group>
    {open && <SimpleGrid cols={{ base: 1, md: Math.min(3, list.length) }} mt="sm" spacing="xs">{list.slice(p * 3, p * 3 + 3).map(a => <Paper key={a.t} bg={c.bg} p="xs"><Group gap="xs" wrap="nowrap"><Prio p={a.p} /><Text size="xs">{a.t}</Text></Group></Paper>)}</SimpleGrid>}
  </Paper>;
}

function Chart({ m, open, onToggle, paged }) {
  const [page, setPage] = useState(0);
  // phones show four slots at a time so the hours stay readable
  const small = useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });
  const size = small ? 4 : 10, pages = Math.ceil(m.slots.length / size), p = Math.min(page, pages - 1), vis = m.slots.slice(p * size, p * size + size);
  const max = Math.max(1, ...m.slots.map(s => Math.max(s.cap, s.fc, s.com)));
  const chip = (color, label, val, col) => <Group gap={10} p={10} wrap="nowrap">
    <Box w={10} h={10} bg={color} style={{ borderRadius: 10 }} />
    <Text size="xs" c={col}>{label}</Text><Text size="xs" fw={600} c={col}>{val}</Text></Group>;
  const Chevron = open ? IconChevronDown : IconChevronRight;
  return <Paper className={"chart" + (open && pages > 1 ? " paged" : "")} px={16} pt={10} pb={open ? (pages > 1 ? 12 : 7) : 10}>
    <Group justify="space-between" mih={37} gap="sm">
      <Group gap="sm">
        <UnstyledButton onClick={onToggle} aria-expanded={open}><Group gap="sm" wrap="nowrap"><Chevron size={20} color={c.brand} /><Title order={5} c={c.text}>Capacity vs. forecast</Title></Group></UnstyledButton>
        {open && pages > 1 && <Group gap={0} wrap="nowrap">
          <ActionIcon variant="default" disabled={!p} onClick={() => setPage(p - 1)} aria-label="Previous time slots"><IconChevronLeft size={16} /></ActionIcon>
          <Text size="xs" w={small ? 140 : 152} ta="center">{vis[0].r.split("–")[0]}–{vis.at(-1).r.split("–")[1]} · {p * size + 1}–{p * size + vis.length} of {m.slots.length}</Text>
          <ActionIcon variant="default" disabled={p === pages - 1} onClick={() => setPage(p + 1)} aria-label="Next time slots"><IconChevronRight size={16} /></ActionIcon></Group>}
      </Group>
      <Group gap="sm">{chip(c.brand, "Capacity", m.capT)}{chip(c.forecast, "Forecast", m.fcT)}{chip(c.orange, "Committed", `${m.comT} · ${m.comPct}%`, c.orange)}</Group>
    </Group>
    {open && <div className="plot" style={{ gridTemplateColumns: `repeat(${vis.length}, minmax(0, 1fr))` }}>{vis.map((s, i) => <Tooltip key={s.r}
      position={i < vis.length / 2 ? "right-start" : "left-start"} offset={{ mainAxis: 7, crossAxis: pages > 1 ? -7 : -43 }}
      withArrow arrowSize={7} arrowPosition="center" color="#05090b" radius="md" px={10} py={5} w={155} events={{ hover: true, focus: true, touch: true }}
      label={<div className="tip">{[["Capacity", s.cap, c.brand], ["Forecast", s.fc, c.forecast], ["Committed", s.com, c.orange]].map(([name, v, col]) =>
        <div key={name}><i style={{ background: col, borderColor: name === "Capacity" ? "#fff" : col }} /><span>{name}</span><b>{v}</b></div>)}</div>}>
      <div className="slot" tabIndex={0} aria-label={`${s.r}: capacity ${s.cap}, forecast ${s.fc}, committed ${s.com}`}>
        <div className="bars">{[[s.cap, c.brand], [s.fc, c.forecast], [s.com, c.orange]].map(([v, col], j) => <i key={j} style={{ height: v / max * 70, background: col }} />)}</div>
        <Text size="xs" c="dimmed" ta="center">{s.r}</Text></div></Tooltip>)}</div>}
  </Paper>;
}

function SlotTable({ m, noMk, onEdit, onSlot, onService }) {
  const [shut, setShut] = useState({});
  const mk = !noMk && !m.collect;
  const shifts = m.slots.length === 16 ? [["Shift A", "08:00 – 12:00", 0, 8], ["Shift B", "12:00 – 16:00", 8, 16]] : [["Shift A", "08:00 – 12:00", 0, 4], ["Shift B", "12:00 – 16:00", 4, 8]];
  const heads = ["Time slot", ...(mk ? ["Marketplaces"] : []), "Orders forecast", "Fulfilment capacity", "Capacity use", "Committed orders", "Available orders", ...(m.collect ? [] : ["Delivery limit"])];
  const val = (s, i, kind) => !s.cap && !s.locked ? "0" : <Anchor component="button" size="sm" onClick={() => onEdit(i, kind)} aria-label={`Edit ${kind === "dp" ? "Delivery limit" : "Fulfilment capacity"}, ${s.r}`}>{kind === "dp" ? s.lim : s.cap}</Anchor>;
  return <Paper>
    <Group justify="space-between" mb="lg"><Title order={5} c={c.text}>Time slots</Title><SegmentedControl aria-label="Service" size="sm" bg="#e8ebed" value={m.collect ? "Collect" : "All"} onChange={onService} data={[{ value: "All", label: "Delivery" }, { value: "Collect", label: "Collect" }]} /></Group>
    <Table.ScrollContainer minWidth={mk ? 1000 : 860}><Table className="slot-table" highlightOnHover>
      <Table.Thead><Table.Tr>{heads.map(h => <Table.Th key={h}>{h}</Table.Th>)}</Table.Tr></Table.Thead>
      <Table.Tbody>{shifts.map(([name, r, from, to]) => <Fragment key={name}>
        <Table.Tr bg={c.bg}><Table.Td colSpan={heads.length}><UnstyledButton onClick={() => setShut({ ...shut, [name]: !shut[name] })} aria-expanded={!shut[name]}><Group gap="xs">{shut[name] ? <IconChevronRight size={16} /> : <IconChevronDown size={16} />}<div><Text size="sm">{name}</Text><Text size="xs" c="dimmed">{r}</Text></div></Group></UnstyledButton></Table.Td></Table.Tr>
        {!shut[name] && m.slots.slice(from, to).map((s, j) => { const i = from + j, used = s.used ?? s.cap - s.av, p = pct(used, s.cap), q = s.cap ? (s.fc - s.cap) * 100 / s.cap : 0, d = Math.sign(q) * Math.round(Math.abs(q)); return <Table.Tr key={s.r} h={44}>
          <Table.Td><Anchor component="button" size="sm" onClick={() => onSlot(i)}>{range(s.r)}</Anchor></Table.Td>
          {mk && <Table.Td>{slotClosed(s) ? <Badge c={c.red} bg={c.redBg}>Closed</Badge> : <Badge c={c.green} bg={c.greenBg}>Open</Badge>}</Table.Td>}
          <Table.Td><Text size="sm">{s.fc}</Text>{s.cap > 0 && <Text size="xs" c={d > 0 ? c.red : "dimmed"}>{d > 0 ? "+" : d < 0 ? "−" : ""}{Math.abs(d)}% {d > 0 ? "extra" : "capacity"}</Text>}</Table.Td>
          <Table.Td>{val(s, i, "fp")}</Table.Td>
          <Table.Td>{s.cap ? <><Text size="sm">{used} of {s.cap} · {p}%</Text><Progress value={p} size="xs" mt={4} w={130} /></> : "—"}</Table.Td>
          <Table.Td>{s.com}</Table.Td><Table.Td>{s.av}</Table.Td>
          {!m.collect && <Table.Td>{val(s, i, "dp")}</Table.Td>}
        </Table.Tr>; })}
      </Fragment>)}</Table.Tbody>
    </Table></Table.ScrollContainer>
  </Paper>;
}

export default function StorePage({ id, chart, noMk, half, onEdit, onSlot, onSettings }) {
  const S = useApp();
  const [open, setOpen] = useState(chart === "expanded");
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
      <Notes list={list} />
      <Chart m={sum} open={open} onToggle={() => setOpen(!open)} />
      <SlotTable m={m} noMk={hide} onService={svc} onEdit={(i, kind) => onEdit(m, i, kind)} onSlot={onSlot} />
    </Body>
  </>;
}

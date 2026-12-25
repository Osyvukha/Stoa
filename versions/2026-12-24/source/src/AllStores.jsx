import { useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Paper, Group, Stack, Text, Title, Anchor, TextInput, Select, ActionIcon, Table, Badge, Progress, Pagination, SimpleGrid, UnstyledButton, ScrollArea, Popover, Button } from "@mantine/core";
import { IconSearch, IconChevronDown, IconChevronRight, IconChevronUp, IconSelector } from "@tabler/icons-react";
import { PageHead, Body, Kpis, Gear, DateSelect } from "./Shell.jsx";
import { Prio } from "./Notifications.jsx";
import { go, bump, useApp, storeRoute } from "./store.js";
import { S as appS } from "./model.js";
import { c } from "./theme.js";
import { D, ALL, DAYF, NOMK, vsText, signed, pct, rowView, matches, sortRows, ordersOf, closedN, mkLimit, activeAlerts, sName, dayLabel, range, gapOf, closedSlots, normOf, storeSummary } from "./model.js";

export const groups = list => { const m = new Map(); list.forEach(a => { const k = sName(a); if (!m.has(k)) m.set(k, []); m.get(k).push(a); }); return [...m].map(([name, items]) => ({ name, items })); };
const RANK = { high: 0, med: 1, low: 2 };
export const countLabel = l => (l.length === 0 ? "No notifications" : `${l.length} notification${l.length === 1 ? "" : "s"}`) + (l.length ? ` · ${new Set(l.map(sName)).size} store${new Set(l.map(sName)).size === 1 ? "" : "s"}` : "");
export const idByName = n => ALL.findIndex(s => s.name === n);

export function MkBadge({ s }) {
  if (NOMK.includes(s.id)) return <Badge color="gray" c="black">No marketplaces</Badge>;
  const n = closedN(s);
  if (!n) return <Badge c={c.green} bg={c.greenBg}>Open</Badge>;
  const all = n === "all", label = all ? "Closed" : `Closed for ${n} ${n === 1 ? "slot" : "slots"}`;
  // click or tap shows which slots are closed and why
  return <Popover position="bottom-start" shadow="xl" withArrow styles={{ dropdown: { borderColor: "var(--mantine-color-gray-4)" }, arrow: { borderColor: "var(--mantine-color-gray-4)" } }}>
    <Popover.Target><UnstyledButton aria-label={label + ", show times"}><Badge style={{ cursor: "pointer" }} c={all ? c.red : c.orange} bg={all ? c.redBg : c.orangeBg}>{label}</Badge></UnstyledButton></Popover.Target>
    <Popover.Dropdown><Stack gap={4}>
      {all ? <Text size="sm">All time slots</Text> : closedSlots(s).map(x => <Text size="sm" key={x.r}>{range(x.r)}</Text>)}
      <Text size="sm">{s.cap ? `Slots close above ${mkLimit(s.id)}% full.` : "No capacity set."}</Text>
    </Stack></Popover.Dropdown>
  </Popover>;
}

const STATUS = ["All", "Closed slots", "No capacity", "Forecast over capacity"];
const hasStatus = (s, st) => st === "All" ? true : st === "No capacity" ? !s.cap : st === "Closed slots" ? !NOMK.includes(s.id) && !!closedN(s)
  : !!s.cap && storeSummary(s.id).capT > 0 && (storeSummary(s.id).fcT / storeSummary(s.id).capT - 1) * 100 > +appS.app.th[5];
// Key figures of one city, from its stores (the account-level figures are fixed demo values)
function cityKpis(stores) {
  const m = stores.map(s => storeSummary(s.id)), t = k => m.reduce((a, x) => a + (x[k] || 0), 0), o = i => m.reduce((a, x) => a + (x.ord ? x.ord[i] : 0), 0);
  const signed = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + "%", cap = t("capT"), best = stores.reduce((a, b) => b.forecast > a.forecast ? b : a, stores[0]);
  const list = [["Capacity use", cap ? Math.round(t("comT") / cap * 100) + "%" : "—", "", 1], ["Forecast vs capacity", cap ? signed(Math.round((t("fcT") / cap - 1) * 100)) : "—", "", 1],
    ["Orders vs target", o(1) ? signed(Math.round((o(0) / o(1) - 1) * 100)) : "—", "", 1], ["Best store · " + best.name, Math.round(best.forecast * best.share) + " orders", "", 1]];
  const n = v => v >= 10000 ? Math.round(v / 1000) + "k" : v; // no more than four digits
  if (cap) { list[0].sub = `${n(t("comT"))} of ${n(cap)} orders`; list[1].sub = `${n(t("fcT"))} of ${n(cap)} capacity`; }
  if (o(1)) list[2].sub = `${n(o(0))} of ${n(o(1))} target`;
  return list;
}

const COLS = [["name", "Store"], ["mk", "Marketplaces"], ["use", "Capacity use"], ["fc", "Orders forecast"], ["prep", "Prep, min/item"], ["earn", "Orders vs target"]];

export default function AllStores({ route }) {
  const S = useApp();
  const variant = route.startsWith("r19/") ? route.slice(4) : "default";
  // notifications start collapsed on phones
  const small = useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });
  const [open, setOpen] = useState(!small && !variant.includes("collapsed"));
  const [q, setQ] = useState(S.q || "");
  const act = activeAlerts(), list = variant.startsWith("one") ? act.slice(0, 1) : variant === "zero" ? [] : act;
  const region = S.region || "All", per = S.per || 10;
  const status = S.status || "All";
  const rows = ALL.filter(s => matches(s) && (region === "All" || s.region === region) && hasStatus(s, status));
  const clear = () => { setQ(""); set({ q: "", region: "All", status: "All", page: 1 }); };
  const active = [S.q && `search "${S.q}"`, region !== "All" && `city ${region}`, status !== "All" && `status ${status}`].filter(Boolean);
  const pages = Math.max(1, Math.ceil(rows.length / per)), page = Math.min(S.page || 1, pages), from = (page - 1) * per;
  const shown = sortRows(rows.map(rowView)).slice(from, from + per);
  const set = patch => { Object.assign(S, patch); bump(); };
  // the forecast column starts with the worst stores, the others ascending
  const sort = k => { const [a, b] = k === "fc" ? ["desc", "asc"] : ["asc", "desc"]; const d = S.sort.k !== k ? a : S.sort.d === a ? b : null; set({ sort: { k: d ? k : null, d }, page: 1 }); };
  const search = () => set({ q, page: 1 });
  const df = DAYF[S.day];
  const dd = (i, f) => { if (!S.day) return D.kpisAll[i][2]; const h = D.hash("kpi" + S.day + i), n = (h % 9) - 3 || 1; return f ? signed(n * .5) : signed(n) + "%"; };
  const kpis = region !== "All" ? cityKpis(ALL.filter(s => s.region === region)) : [["Capacity use", Math.min(99, Math.round(82 * df * (S.service === "Collect" ? .85 : 1))) + "%", dd(0), 1], ["Forecast vs capacity", signed(12 + Math.round((df - 1) * 80)) + "%", dd(1), 1],
    ["Orders vs target", signed(-10 + Math.round((df - 1) * 40)) + "%", dd(2), 1], [D.kpisAll[4][0], Math.round(751 * df) + " orders", "", 1]];
  // network totals (sample: 50k orders of capacity, 40k target) behind the account-level percentages
  if (region === "All") [[50, 0, "orders"], [50, 100, "capacity"], [40, 100, "target"]].forEach(([total, base, word], i) => {
    const p = base + parseInt(kpis[i][1].replace("−", "-"), 10);
    kpis[i].sub = `${Math.round(total * p / 100)}k of ${total}k ${word}`;
  });
  return <>
    <PageHead title="Capacity overview" note={region === "All" ? undefined : region} controls={<><DateSelect S={S} onChange={day => set({ day })} /><Gear label="Account settings" onClick={() => go("r55/account-settings")} /></>}>
      <Kpis account items={kpis} day={S.day} /></PageHead>
    <Body>
      {list.length > 0 && <Paper>
        <Group justify="space-between">
          <UnstyledButton onClick={() => setOpen(!open)} aria-expanded={open}><Group gap="xs">{open ? <IconChevronDown size={18} /> : <IconChevronRight size={18} />}<Title order={2} size="h5" c="black">{countLabel(list)}</Title></Group></UnstyledButton>
          {groups(list).length >= 3 && <Anchor component="button" size="sm" onClick={() => go("r19/alerts-drawer")}>View all</Anchor>}
        </Group>
        {open && <SimpleGrid cols={{ base: 1, md: 3 }} mt="sm" spacing="xs">{groups(list).slice(0, 3).map(g => { const id = idByName(g.name); const items = [...g.items].sort((a, b) => RANK[a.p] - RANK[b.p]); return <Paper key={g.name} bg={c.bg} p="xs" style={{ cursor: "pointer" }} onClick={() => go(storeRoute(id))}>
          <Group justify="space-between" align="flex-start" wrap="nowrap"><div><Text size="sm" fw={700}>{g.name}</Text><Text size="xs" c="dimmed">{ALL[id]?.sub}</Text></div>
            <Anchor component="button" size="sm" onClick={e => { e.stopPropagation(); go(storeRoute(id)); }} aria-label={"View " + g.name}>View</Anchor></Group>
          <Group gap="xs" mt="xs">{items.slice(0, 3).map(a => <Group key={a.t} gap={4} wrap="nowrap"><Prio p={a.p} /><Text size="xs">{a.c}</Text></Group>)}{g.items.length > 3 && <Text size="xs" c="dimmed">+{g.items.length - 3} more</Text>}</Group>
        </Paper>; })}</SimpleGrid>}
      </Paper>}
      <Paper>
        <Stack gap="sm">
          <Title order={2} size="h5" c="black">{ALL.length} stores</Title>
          <Group gap="xs">
            <TextInput style={{ flex: 1, minWidth: 180 }} placeholder="Search store name" aria-label="Search store name" value={q} onChange={e => setQ(e.currentTarget.value)} onKeyDown={e => e.key === "Enter" && search()} />
            <ActionIcon variant="outline" size="input-sm" aria-label="Search" onClick={search}><IconSearch size={18} /></ActionIcon>
            <Select w={190} className="filter" searchable aria-label="City/town" data={D.regions.map(r => ({ value: r, label: "City/town: " + r }))} value={region} allowDeselect={false} onFocus={e => e.currentTarget.select()} onChange={v => set({ region: v, page: 1 })} filter={({ options, search }) => { const f = v => v.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(); return options.filter(o => !search || search === "City/town: " + region || f(o.label).includes(f(search))); }} nothingFoundMessage="No cities or towns found" />
            <Select w={190} className="filter" aria-label="Service" data={["All", "Fast delivery", "Same day", "Next day", "Collect"].map(x => ({ value: x, label: "Service: " + x }))} value={S.service} allowDeselect={false} onChange={v => set({ service: v, page: 1 })} />
            <Select w={250} className="filter" aria-label="Status" data={STATUS.map(x => ({ value: x, label: "Status: " + x }))} value={status} allowDeselect={false} onChange={v => set({ status: v, page: 1 })} />
          </Group>
          <Table.ScrollContainer minWidth={860}><Table className="stores-table" highlightOnHover>
            <Table.Thead><Table.Tr>{COLS.map(([k, label]) => { const d = S.sort.k === k ? S.sort.d : null, I = d === "asc" ? IconChevronUp : d === "desc" ? IconChevronDown : IconSelector;
              return <Table.Th key={k} aria-sort={d === "asc" ? "ascending" : d === "desc" ? "descending" : "none"}><UnstyledButton onClick={() => sort(k)}><Group gap={6} wrap="nowrap"><Text size="sm" fw={700}>{label}</Text><I size={14} /></Group></UnstyledButton></Table.Th>; })}</Table.Tr></Table.Thead>
            <Table.Tbody>{shown.map(s => { const p = s.cap ? pct(s.used, s.cap) : 0; return <Table.Tr key={s.id}>
              <Table.Td><Anchor component="button" size="sm" ta="left" onClick={() => go(storeRoute(s.id))}>{s.name}</Anchor><Text size="xs" c="dimmed">{s.sub}</Text></Table.Td>
              <Table.Td><MkBadge s={s} /></Table.Td>
              <Table.Td w={180}>{s.cap ? <><Text size="sm">{s.used} of {s.cap} · {p}%</Text><Progress.Root size="xs" mt={4} w={140}><Progress.Section value={p} color={p >= 90 ? c.red : "brand"} aria-label={`Capacity use, ${s.name}`} /></Progress.Root></> : <Text size="sm" c="dimmed">No capacity</Text>}</Table.Td>
              <Table.Td><Text size="sm">{s.forecast}</Text><Text size="xs" c={s.vs > +S.app.th[5] ? c.orange : "dimmed"}>{s.vs === null ? "No capacity" : vsText(s.forecast, s.cap)}</Text></Table.Td>
              <Table.Td c={s.prep > normOf(s.id) ? c.red : undefined}>{s.prep ? s.prep.toFixed(1) : "—"}</Table.Td>
              <Table.Td>{s.cap ? <><Text size="sm">{ordersOf(s).join(" / ")}</Text>{gapOf(s) !== null && <Text size="xs" c="dimmed">{gapOf(s) < 0 ? `${-gapOf(s)}% behind target` : gapOf(s) > 0 ? `${gapOf(s)}% ahead of target` : "On target"}</Text>}</> : "—"}</Table.Td></Table.Tr>; })}
              {!shown.length && <Table.Tr><Table.Td colSpan={6} ta="center" py="xl"><Stack gap="xs" align="center"><Text size="sm">No stores match {active.join(", ") || "the filters"}</Text>{active.length > 0 && <Button variant="outline" size="xs" onClick={clear}>Clear filters</Button>}</Stack></Table.Td></Table.Tr>}</Table.Tbody>
          </Table></Table.ScrollContainer>
          {shown.length > 0 && <Group justify="space-between">
            <Text size="xs" c="dimmed">{`${from + 1}–${from + shown.length} of ${rows.length}`}</Text>
            <Group><Pagination size="sm" getControlProps={k => ({ "aria-label": k === "next" ? "Next page" : k === "previous" ? "Previous page" : undefined })} total={pages} value={page} onChange={p => set({ page: p })} />
              <Group gap="xs"><Text size="xs" c="dimmed">Per page</Text><Select size="xs" w={70} data={["10", "25"]} value={String(per)} allowDeselect={false} aria-label="Per page" onChange={v => set({ per: +v, page: 1 })} /></Group></Group>
          </Group>}
        </Stack>
      </Paper>
    </Body>
  </>;
}

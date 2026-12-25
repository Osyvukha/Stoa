import { useMediaQuery } from "@mantine/hooks";
import { Box, Stack, Group, NavLink, Text, Select, ActionIcon, Title, Paper, Divider, Tooltip, Burger, Drawer } from "@mantine/core";
import { IconCalendar, IconSearch, IconShoppingCart, IconUser, IconWorld, IconLogout, IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand, IconSettings, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { logo, logoMark } from "./logo-src.js";
import { go } from "./store.js";
import { c } from "./theme.js";
import { D, PERIODS } from "./model.js";

const MENU = [["r19/default", "Capacity", IconCalendar], ["orders", "Orders", IconSearch], ["picking", "In-store picking", IconShoppingCart], ["couriers", "Couriers", IconUser]];
export const Logo = ({ h, mark, color = c.white }) => <span style={{ display: "inline-flex", color }} dangerouslySetInnerHTML={{ __html: mark ? logoMark(h) : logo(h) }} />;

const useSmall = () => useMediaQuery("(max-width: 760px)", undefined, { getInitialValueInEffect: false });

export function Shell({ active = "r19/default", children }) {
  const [shut, setCol] = useState(false);
  const small = useSmall();
  const [drawer, setDrawer] = useState(false);
  const col = shut && !small;
  const nav = to => { setDrawer(false); go(to); };
  const item = (label, Icon, props) => <Tooltip key={label} label={label} position="right" disabled={!col}>
    <NavLink component="button" className="nav" label={col ? null : <span className="lbl">{label}</span>} aria-label={label} leftSection={<Icon size={16} />} {...props} /></Tooltip>;
  const items = <>
    {!col && <Text className="lbl menu-label" size="xs" c={c.menuLabel}>Main Menu</Text>}
    {MENU.map(([to, label, Icon]) => item(label, Icon, { active: active === to, onClick: () => nav(to) }))}
    <Divider className="menu-rule" color={c.menuRule} />
    {!col && <Text className="lbl menu-label" size="xs" c={c.menuLabel}>Tools</Text>}
    {col ? item("Language", IconWorld, {}) : <Group justify="space-between" wrap="nowrap" className="lbl menu-lang">
      <Group gap="sm" wrap="nowrap"><IconWorld size={16} /><Text size="sm">Language</Text></Group>
      <Select size="xs" w={80} data={["Eng", "Ro"]} defaultValue="Eng" allowDeselect={false} aria-label="Language" /></Group>}
    {item("Sign out", IconLogout, { onClick: () => nav("r24/signin") })}
  </>;
  // Phones: a top bar with a burger; the menu slides over the page
  if (small) return <div className="shell phone">
    <div className="topbar" role="region" aria-label="App bar"><Burger opened={drawer} onClick={() => setDrawer(!drawer)} color="white" size="sm" aria-label="Open menu" /><Logo h={24} /></div>
    <Drawer opened={drawer} onClose={() => setDrawer(false)} position="left" size={260} padding={0} withCloseButton={false} attributes={{ content: { "aria-label": "Menu" } }} classNames={{ content: "menu-drawer" }}>
      <nav className="menu" aria-label="Main">
        <Group px="md" h={64} justify="space-between" wrap="nowrap"><Logo h={24} /><ActionIcon variant="transparent" c="white" onClick={() => setDrawer(false)} aria-label="Close menu"><IconX size={20} /></ActionIcon></Group>
        {items}
      </nav>
    </Drawer>
    <main className="main">{children}</main>
  </div>;
  const toggle = <ActionIcon variant="transparent" c="white" onClick={() => setCol(!shut)} aria-label={col ? "Expand menu" : "Collapse menu"}>{col ? <IconLayoutSidebarLeftExpand size={20} /> : <IconLayoutSidebarLeftCollapse size={20} />}</ActionIcon>;
  return <div className="shell">
    <nav className={"menu" + (col ? " collapsed" : "")} aria-label="Main">
      <Stack gap={0} pb="md" style={{ position: "sticky", top: 0 }}>
        {col
          ? <Stack align="center" gap="sm" pt={30} pb={34}><Logo h={24} mark />{toggle}</Stack>
          : <Group px="md" h={80} justify="space-between" wrap="nowrap"><Logo h={24} />{toggle}</Group>}
        {items}
      </Stack>
    </nav>
    <main className="main">{children}</main>
  </div>;
}

export const Gear = ({ label, onClick }) => <ActionIcon variant="outline" size="lg" aria-label={label} onClick={onClick}><IconSettings size={20} /></ActionIcon>;
export const DateSelect = ({ S, onChange }) => <Select w={190} className="date" aria-label="Date" data={PERIODS.map((x, i) => ({ value: String(i), label: x }))} value={String(S.day)} allowDeselect={false} onChange={v => onChange(+v)} />;

function Delta({ k, day }) {
  if (!k[2]) return null;
  const neg = /^[−-]/.test(k[2]), name = k[0];
  const good = /^Orders vs target|^Picks per hour|^Items to prepare/.test(name) ? 1 : /^Prep time/.test(name) ? -1 : 0;
  const fc = name === "Forecast vs capacity", g = good;
  const color = fc ? (neg ? c.text : c.red) : g === 0 ? c.text : neg === (g < 0) ? c.green : c.red;
  // a change between two percentages is in points, and every change names its period
  const pts = /^(Capacity use|Forecast vs capacity|Orders vs target)/.test(name);
  const text = (pts ? k[2].replace(/%$/, /^[+−-]1%$/.test(k[2]) ? " pt" : " pts") : k[2]) + (day ? " vs last wk" : " vs yest.");
  return <Text size="xs" fw={600} c={color}>{text}</Text>;
}
const KPI_HELP = [["Capacity use", "Committed orders as a share of fulfilment capacity."], ["Forecast vs capacity", "How far the orders forecast is over or under fulfilment capacity."],
  ["Orders vs target", "How far orders are above or below the target."], ["Best store", "The store with the most orders yesterday."], ["Picks per hour", "Items one picker picks in an hour."],
  ["Items to prepare", "Items in committed orders."], ["Prep time", "Average time a picker needs to prepare one item."]];
const help = k => [KPI_HELP.find(h => k[0].startsWith(h[0]))?.[1], !k.sub && k[4] && k[4] + "."].filter(Boolean).join(" ");
// The two signed figures read as words: "12% over capacity", "10% behind target"
const SIGNED = { "Forecast vs capacity": ["Forecast", "over capacity", "under capacity", "At capacity"], "Orders vs target": ["Orders", "ahead of target", "behind target", "On target"] };
function words(name, value) {
  const w = SIGNED[name], m = w && /^([+−-]?)(\d+)%$/.exec(value);
  return [w ? w[0] : name, !m ? value : +m[2] === 0 ? w[3] : `${m[2]}% ${m[1] === "+" ? w[1] : w[2]}`];
}
export function Kpis({ items, day, account }) {
  const small = useSmall();
  const [tapped, setTapped] = useState(null); // phones have no hover: a tap on a card shows its tooltip
  return <Stack gap="xs">
    <div className="kpis" style={{ "--n": items.length }} role="group" aria-label="Key figures" tabIndex={small ? 0 : undefined}>{items.map(k => <Tooltip key={k[0]} label={help(k)} position="bottom" withArrow multiline w={220} events={{ hover: true, focus: true, touch: false }} opened={small ? tapped === k[0] : undefined}>
      <Paper tabIndex={0} onClick={() => setTapped(tapped === k[0] ? null : k[0])} onBlur={() => setTapped(null)} className={/^Best store/.test(k[0]) ? "kpi-wide" : undefined} bg={c.kpi} px="md" py="sm">
      <Text size="xs" fw={600} tt="uppercase">{account && k[0] === "Forecast vs capacity" ? "Orders forecast" : words(k[0], k[1])[0]}</Text>
      {account
        // account level: the change sits beside the value; it wraps only when a card is too narrow
        ? <Stack className="kpi-value" gap="xs" pt="xs"><Group justify="space-between" gap="xs"><Text fw={700}>{words(k[0], k[1])[1]}</Text><Delta k={k} day={day} /></Group>{k.sub && <Text size="xs" c="dimmed">{k.sub}</Text>}</Stack>
        : <Stack className="kpi-value" gap="xs" pt="xs" align="flex-start"><Text fw={700}>{words(k[0], k[1])[1]}</Text>{k.sub && <Text size="xs" c="dimmed">{k.sub}</Text>}<Delta k={k} day={day} /></Stack>}</Paper></Tooltip>)}</div>
  </Stack>;
}
export const PageHead = ({ title, note, controls, sub, children }) => <Box className="head page-x" pt="lg" pb="xs">
  <Stack gap="xs" className={sub ? "head-stack has-sub" : "head-stack"}><Group justify="space-between" align="flex-start" gap="xs" className="head-row"><Group gap="xs" align="center"><Title order={1} size="h2" c="black">{title}</Title>{note && <Text size="xs" c="dimmed">{note}</Text>}</Group><Group gap="md" wrap="nowrap" className="controls">{controls}</Group></Group>{sub}{children}</Stack></Box>;
export const Body = ({ children }) => <Stack className="page-x" pt="lg" pb="xl" gap="lg">{children}</Stack>;

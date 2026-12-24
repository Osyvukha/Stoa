import { useMediaQuery } from "@mantine/hooks";
import { Box, Stack, Group, NavLink, Text, Select, ActionIcon, Title, Paper, Divider, Tooltip, Burger, Drawer } from "@mantine/core";
import { IconCalendar, IconSearch, IconShoppingCart, IconUser, IconWorld, IconLogout, IconLayoutSidebarLeftCollapse, IconLayoutSidebarLeftExpand, IconTrendingUp, IconTrendingDown, IconSettings, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { logo, logoMark } from "./logo-src.js";
import { go } from "./store.js";
import { c } from "./theme.js";
import { D, PERIODS } from "./model.js";

const MENU = [["r19/default", "Capacity", IconCalendar], ["orders", "Orders", IconSearch], ["picking", "In-store picking", IconShoppingCart], ["couriers", "Couriers", IconUser]];
export const Logo = ({ h, mark, color = "#fff" }) => <span style={{ display: "inline-flex", color }} dangerouslySetInnerHTML={{ __html: mark ? logoMark(h) : logo(h) }} />;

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
    {!col && <Text className="lbl menu-label" size="xs" c="#a4cf9c">Main Menu</Text>}
    {MENU.map(([to, label, Icon]) => item(label, Icon, { active: active === to, onClick: () => nav(to) }))}
    <Divider className="menu-rule" color="rgba(255,255,255,.3)" />
    {!col && <Text className="lbl menu-label" size="xs" c="#a4cf9c">Tools</Text>}
    {col ? item("Language", IconWorld, {}) : <Group justify="space-between" wrap="nowrap" className="lbl menu-lang">
      <Group gap="sm" wrap="nowrap"><IconWorld size={16} /><Text size="sm">Language</Text></Group>
      <Select size="xs" w={80} data={["Eng", "Ro"]} defaultValue="Eng" allowDeselect={false} aria-label="Language" /></Group>}
    {item("Sign out", IconLogout, { onClick: () => nav("r24/signin") })}
  </>;
  // Phones: a top bar with a burger; the menu slides over the page
  if (small) return <div className="shell phone">
    <header className="topbar"><Burger opened={drawer} onClick={() => setDrawer(!drawer)} color="white" size="sm" aria-label="Open menu" /><Logo h={24} /></header>
    <Drawer opened={drawer} onClose={() => setDrawer(false)} position="left" size={260} padding={0} withCloseButton={false} aria-label="Menu" classNames={{ content: "menu-drawer" }}>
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
  const small = useSmall();
  if (!k[2]) return null;
  const neg = /^[−-]/.test(k[2]), name = k[0];
  const good = /^Orders vs target|^Picks per hour|^Items to prepare/.test(name) ? 1 : /^Prep time/.test(name) ? -1 : 0;
  const fc = name === "Forecast vs capacity", g = good;
  const color = fc ? (neg ? c.text : c.red) : g === 0 ? c.text : neg === (g < 0) ? c.green : c.red;
  const Icon = neg || /^Prep time/.test(name) ? IconTrendingDown : IconTrendingUp; // as drawn in Figma
  return <Tooltip disabled={small} label={"Change against " + (day ? "the same weekday last week" : "the same time yesterday")}>
    <Group gap={4} wrap="nowrap" c={color}><Icon size={16} color={color} /><Text size="xs" fw={600}>{k[2]}</Text></Group></Tooltip>;
}
export function Kpis({ items, day }) {
  const small = useSmall();
  return <Stack gap="xs">
    <div className="kpis" style={{ "--n": items.length }} role="group" aria-label="Key figures" tabIndex={small ? 0 : undefined}>{items.map(k => <Paper key={k[0]} className={/^Best store/.test(k[0]) ? "kpi-wide" : undefined} bg={c.kpi} px="md" py="sm" title={k[4] || undefined}>
      <Text size="xs" fw={600} tt="uppercase">{k[0]}</Text>
      <Group className="kpi-value" justify="space-between" pt="xs" wrap="nowrap"><Text fw={700}>{k[1]}</Text><Delta k={k} day={day} /></Group></Paper>)}</div>
    {items.some(k => k[2]) && <Text size="xs" c="dimmed" ta="right">Changes are vs {day ? "the same weekday last week" : "yesterday at the same hour"}.</Text>}
  </Stack>;
}
export const PageHead = ({ title, note, controls, sub, children }) => <Box className="head page-x" pt="lg" pb="xs">
  <Stack gap="xs"><Group justify="space-between" align="flex-start" gap="xs"><Group gap="xs" align="center"><Title order={2} c="black">{title}</Title>{note && <Text size="xs" c="dimmed">{note}</Text>}</Group><Group gap="md" wrap="nowrap" className="controls">{controls}</Group></Group>{sub}{children}</Stack></Box>;
export const Body = ({ children }) => <Stack className="page-x" pt="lg" pb="xl" gap="lg">{children}</Stack>;

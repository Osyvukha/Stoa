import { createElement } from "react";
import { createTheme, Paper, Table, Drawer, Modal, Badge, Anchor, Select } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
/* Values resolved from the variables used on the Figma screens (Ahold Mantine DS, teal mode). */
export const c = { brand: "#005555", text: "#11181c", dimmed: "#626b73", bg: "#f7f8f9", kpi: "#f6fbf9", red: "#da150b", redBg: "#ffe0d6",
  green: "#008000", greenBg: "#e5f6de", orange: "#c65200", orangeBg: "#fdf1c7", forecast: "#62a75b", internal: "#0b7285",
  white: "#ffffff", line: "var(--mantine-color-gray-2)", track: "#e8ebed", hover: "#fbfdfc", tip: "#05090b", menuLabel: "#a4cf9c", menuRule: "rgba(255,255,255,.3)" };
/* the same colours for app.css */
export const cssVars = () => ({ variables: { "--stoa-bg": c.bg, "--stoa-track": c.track, "--stoa-hover": c.hover, "--stoa-menu-hover": "rgba(255,255,255,.08)", "--stoa-menu-active": "rgba(255,255,255,.12)" }, light: {}, dark: {} });
const brand = ["#f6fbf9", "#e3f1ef", "#c2ded9", "#94c2bb", "#5c9e97", "#2f7f7a", "#156a68", "#005555", "#004747", "#003838"];
export const theme = createTheme({
  primaryColor: "brand", primaryShade: 7, colors: { brand }, black: c.text,
  fontFamily: 'Roboto, Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
  headings: { fontFamily: '"Euclid Flex", Inter, system-ui, sans-serif', fontWeight: "700", sizes: { h2: { fontSize: "26px" }, h4: { fontSize: "18px" }, h5: { fontSize: "16px" } } },
  defaultRadius: "md", radius: { sm: "4px", md: "8px", lg: "16px" },
  spacing: { xs: "10px", sm: "12px", md: "16px", lg: "20px", xl: "32px" },
  cursorType: "pointer",
  components: {
    Select: Select.extend({ defaultProps: { rightSection: createElement(IconChevronDown, { size: 16 }), rightSectionPointerEvents: "none" } }),
    Paper: Paper.extend({ defaultProps: { p: "md", radius: "md" } }),
    Table: Table.extend({ defaultProps: { verticalSpacing: "xs", horizontalSpacing: "xs", fz: "sm" } }),
    Drawer: Drawer.extend({ defaultProps: { position: "right", size: 440, overlayProps: { backgroundOpacity: 0.6 } } }),
    Modal: Modal.extend({ defaultProps: { centered: true, overlayProps: { backgroundOpacity: 0.6 } } }),
    Anchor: Anchor.extend({ defaultProps: { underline: "hover" } }),
    Badge: Badge.extend({ defaultProps: { variant: "light", size: "xs" } })
  }
});

import { IconAlertCircle, IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import { c } from "./theme.js";
export const Prio = ({ p, size = 14 }) => p === "high" ? <IconAlertCircle size={size} color={c.red} style={{ flex: "none" }} /> : p === "med" ? <IconAlertTriangle size={size} color={c.orange} style={{ flex: "none" }} /> : <IconInfoCircle size={size} color={c.brand} style={{ flex: "none" }} />;

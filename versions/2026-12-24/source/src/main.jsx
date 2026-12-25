import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "./app.css";
import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { theme, cssVars } from "./theme.js";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <MantineProvider theme={theme} cssVariablesResolver={cssVars} forceColorScheme="light"><Notifications position="bottom-center" /><App /></MantineProvider>
);

import { useMediaQuery } from "@mantine/hooks";
import { useState } from "react";
import { Paper, Stack, Title, Text, TextInput, PasswordInput, Button, List, ThemeIcon, Alert, Box, Center } from "@mantine/core";
import { IconCheck, IconAlertCircle } from "@tabler/icons-react";
import { Logo } from "./Shell.jsx";
import { go } from "./store.js";
import { c } from "./theme.js";

export default function SignIn({ state }) {
  const [email, setEmail] = useState(state === "validation" ? "" : "manager.store@stoa.io");
  const [pw, setPw] = useState(state === "validation" ? "" : "password");
  const [tried, setTried] = useState(state === "validation");
  const small = useMediaQuery("(max-width: 760px)");
  const size = small ? "sm" : "md";
  return <main className="signin">
    <Box className="si-left" bg={c.brand} c="white" p="xl">
      <Logo h={44} />
      <Stack mt={160} gap="lg"><Title order={2} c="white">Run your store's day from one place.</Title><Text size="lg">Capacity, orders and picking for every time slot.</Text>
        <List spacing="sm" size="md" icon={<ThemeIcon color="white" c={c.brand} radius="xl" size={24}><IconCheck size={14} /></ThemeIcon>}>
          {["See free capacity and the forecast for each time slot", "Follow orders from picking to pickup", "Open or close time slots and marketplaces when the day changes"].map(t => <List.Item key={t}>{t}</List.Item>)}</List></Stack>
    </Box>
    <Center className="si-form" p="md"><Paper className="si-card" w={400} maw="100%" p={small ? "lg" : "xl"} component="form" noValidate onSubmit={e => { e.preventDefault(); setTried(true); if (email && pw) go("r19/default"); }}>
      <Stack gap="lg"><Box className="si-mlogo"><Logo h={24} color={c.brand} /></Box><Stack gap="xs"><Title order={1} size={small ? "h4" : "h2"}>Sign in</Title>{small && <Text size="sm" c="dimmed">Capacity, orders and picking for every time slot.</Text>}</Stack>
        {state === "error" && <Alert color="red" icon={<IconAlertCircle size={18} />} title="Incorrect email or password">Check your details and try again.</Alert>}
        <TextInput size={size} label="Email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.currentTarget.value)} error={tried && !email && "Required field"} />
        <PasswordInput size={size} label="Password" autoComplete="current-password" value={pw} onChange={e => setPw(e.currentTarget.value)} error={tried && !pw && "Required field"} />
        <Button type="submit" size={small ? "md" : "lg"} fullWidth>Sign in</Button><Text size="xs" c="dimmed">Need access? Ask your area manager to add you.</Text></Stack>
    </Paper></Center>
  </main>;
}

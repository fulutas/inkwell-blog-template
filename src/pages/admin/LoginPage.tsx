import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Center, Paper, Stack, Title, Text, TextInput,
  PasswordInput, Button, Alert, Box,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconFeather, IconAlertCircle } from "@tabler/icons-react";
import { useAuth } from "@/context/AuthContext";
import './LoginPage.scss';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: { username: "", password: "" },
    validate: {
      username: (v) => (!v ? "Username is required" : null),
      password: (v) => (!v ? "Password is required" : null),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true);
    setError(false);
    const ok = await login(values.username, values.password);
    setLoading(false);
    if (ok) navigate("/admin/dashboard", { replace: true });
    else setError(true);
  };

  return (
    <Box className="root">
      <Center mih="100vh" p="xl">
        <Paper className="card" p="xl" radius="xl" withBorder w="100%" maw={420}>
          <Stack gap="xl">
            <Stack gap="xs" align="center">
              <Box className="logoIcon">
                <IconFeather size={28} stroke={1.5} />
              </Box>
              <Title order={2} className="title">Welcome back</Title>
              <Text fz="sm" c="dimmed" ta="center">
                Sign in to the Inkwell admin panel
              </Text>
            </Stack>

            {error && (
              <Alert icon={<IconAlertCircle size={16} />} color="red" radius="lg">
                Invalid username or password. Try{" "}
                <Text span fw={600}>admin / inkwell2025</Text>
              </Alert>
            )}

            <form onSubmit={form.onSubmit(handleSubmit)}>
              <Stack gap="md">
                <TextInput
                  label="Username"
                  placeholder="admin"
                  radius="lg"
                  {...form.getInputProps("username")}
                />
                <PasswordInput
                  label="Password"
                  placeholder="••••••••"
                  radius="lg"
                  {...form.getInputProps("password")}
                />
                <Button
                  type="submit"
                  fullWidth
                  size="md"
                  radius="xl"
                  loading={loading}
                  color="violet"
                  mt="xs"
                >
                  Sign In
                </Button>
              </Stack>
            </form>

            <Text fz="xs" c="dimmed" ta="center">
              Demo credentials: <Text span fw={600}>admin</Text> /{" "}
              <Text span fw={600}>inkwell2025</Text>
            </Text>
          </Stack>
        </Paper>
      </Center>
    </Box>
  );
}

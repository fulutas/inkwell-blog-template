import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  AppShell, Group, Text, NavLink, Stack, Avatar, Menu,
  ActionIcon, Badge, Tooltip, Box, Burger,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconLayoutDashboard, IconArticle, IconCategory,
  IconSettings, IconLogout, IconFeather, IconChevronRight,
  IconUser, IconSun, IconMoon,
} from "@tabler/icons-react";
import { useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import { useAuth } from "@/context/AuthContext";
import './AdminLayout.scss';

const navItems = [
  { label: "Dashboard",  href: "/admin/dashboard",   icon: IconLayoutDashboard },
  { label: "Posts",       href: "/admin/posts",        icon: IconArticle },
  { label: "Categories",  href: "/admin/categories",   icon: IconCategory },
  { label: "Settings",    href: "/admin/settings",     icon: IconSettings },
];

export function AdminLayout() {
  const [opened, { toggle }] = useDisclosure();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { setColorScheme } = useMantineColorScheme();
  const computedScheme = useComputedColorScheme("light");

  const handleLogout = () => {
    logout();
    navigate("/admin", { replace: true });
  };

  return (
    <AppShell
      navbar={{ width: 240, breakpoint: "sm", collapsed: { mobile: !opened } }}
      header={{ height: 60 }}
      padding="md"
      className="shell"
    >
      {/* Header */}
      <AppShell.Header className="header">
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Link to="/admin/dashboard" className="logo">
              <IconFeather size={20} stroke={1.5} />
              <Text fw={700} fz="lg" className="logoText">Inkwell</Text>
              <Badge size="xs" variant="light" color="violet">Admin</Badge>
            </Link>
          </Group>

          <Group gap="xs">
            <Tooltip label={computedScheme === "light" ? "Dark mode" : "Light mode"}>
              <ActionIcon
                variant="subtle"
                size="lg"
                radius="xl"
                onClick={() => setColorScheme(computedScheme === "light" ? "dark" : "light")}
              >
                {computedScheme === "light" ? <IconMoon size={18} /> : <IconSun size={18} />}
              </ActionIcon>
            </Tooltip>
            <Tooltip label="View blog">
              <ActionIcon variant="subtle" size="lg" radius="xl" component={Link} to="/">
                <IconFeather size={18} />
              </ActionIcon>
            </Tooltip>
            <Menu shadow="md" radius="lg" position="bottom-end">
              <Menu.Target>
                <Avatar
                  src={null}
                  size={32}
                  radius="xl"
                  color="violet"
                  className="avatar"
                >
                  {user?.username[0].toUpperCase()}
                </Avatar>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>{user?.email}</Menu.Label>
                <Menu.Item leftSection={<IconUser size={14} />}>{user?.username}</Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  color="red"
                  leftSection={<IconLogout size={14} />}
                  onClick={handleLogout}
                >
                  Sign Out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      {/* Navbar */}
      <AppShell.Navbar className="navbar" p="md">
        <Stack gap={4} flex={1}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.href;
            return (
              <NavLink
                key={item.href}
                component={Link}
                to={item.href}
                label={item.label}
                leftSection={<Icon size={18} stroke={1.5} />}
                rightSection={active ? <IconChevronRight size={14} /> : null}
                active={active}
                className="navLink"
                radius="lg"
              />
            );
          })}
        </Stack>

        <Box className="userSection" p="sm">
          <Group gap="sm">
            <Avatar size={32} radius="xl" color="violet">
              {user?.username[0].toUpperCase()}
            </Avatar>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <Text fz="sm" fw={600} truncate>{user?.username}</Text>
              <Text fz="xs" c="dimmed" truncate>{user?.role}</Text>
            </div>
          </Group>
        </Box>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

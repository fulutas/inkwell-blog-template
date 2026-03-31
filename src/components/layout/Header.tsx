import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  AppShell, Group, Text, Burger, Drawer, Stack, Anchor,
  ActionIcon, useComputedColorScheme, useMantineColorScheme, Container,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconSun, IconMoon, IconFeather } from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import './Header.scss';

const navLinks = [
  { label: "Blog", href: "/blog" },
  { label: "Technology", href: "/blog?category=technology" },
  { label: "Design", href: "/blog?category=design" },
  { label: "Development", href: "/blog?category=development" },
];

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { setColorScheme } = useMantineColorScheme();
  const computedScheme = useComputedColorScheme("light");
  const location = useLocation();
  const { settings } = useBlog();

  const toggleScheme = () => setColorScheme(computedScheme === "light" ? "dark" : "light");

  return (
    <>
      <AppShell.Header className="header">
        <Container size="xl" h="100%">
          <Group h="100%" justify="space-between">
            <Link to="/" className="logo">
              <IconFeather size={22} stroke={1.5} />
              <Text fw={700} fz="xl" className="logoText">{settings.siteName}</Text>
            </Link>

            <Group gap="xl" visibleFrom="sm">
              {navLinks.map((link) => (
                <Anchor
                  key={link.href}
                  component={Link}
                  to={link.href}
                  className="navLink"
                  data-active={location.pathname + location.search === link.href || undefined}
                >
                  {link.label}
                </Anchor>
              ))}
            </Group>

            <Group>
              <ActionIcon variant="subtle" onClick={toggleScheme} size="lg" radius="xl">
                {computedScheme === "light" ? <IconMoon size={18} /> : <IconSun size={18} />}
              </ActionIcon>
              <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <Drawer opened={opened} onClose={close} title={settings.siteName} padding="xl">
        <Stack gap="lg">
          {navLinks.map((link) => (
            <Anchor key={link.href} component={Link} to={link.href} onClick={close} fz="lg" fw={500}>
              {link.label}
            </Anchor>
          ))}
        </Stack>
      </Drawer>
    </>
  );
}

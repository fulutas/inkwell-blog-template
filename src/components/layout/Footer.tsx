import { Container, Group, Text, Anchor, Stack, Divider } from "@mantine/core";
import { Link } from "react-router";
import { IconFeather, IconBrandTwitter, IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import './Footer.scss';

export function Footer() {
  const { settings } = useBlog();

  return (
    <footer className="footer">
      <Container size="xl">
        <Group justify="space-between" align="flex-start" py="xl" wrap="wrap" gap="xl">
          <Stack gap="xs" maw={300}>
            <Group gap="xs">
              <IconFeather size={20} stroke={1.5} />
              <Text fw={700} fz="lg" className="logoText">{settings.siteName}</Text>
            </Group>
            <Text fz="sm" c="dimmed" lh={1.7}>{settings.siteDescription}</Text>
          </Stack>

          <Group gap="xl" align="flex-start">
            <Stack gap="xs">
              <Text fw={600} fz="sm">Navigation</Text>
              {[["Blog", "/blog"], ["Technology", "/blog?category=technology"], ["Design", "/blog?category=design"]].map(([label, href]) => (
                <Anchor key={href} component={Link} to={href} fz="sm" c="dimmed">{label}</Anchor>
              ))}
            </Stack>

            <Stack gap="xs">
              <Text fw={600} fz="sm">Connect</Text>
              <Anchor href={settings.socialLinks.twitter} target="_blank" fz="sm" c="dimmed">
                <Group gap={6}><IconBrandTwitter size={14} />Twitter</Group>
              </Anchor>
              <Anchor href={settings.socialLinks.github} target="_blank" fz="sm" c="dimmed">
                <Group gap={6}><IconBrandGithub size={14} />GitHub</Group>
              </Anchor>
              <Anchor href={settings.socialLinks.linkedin} target="_blank" fz="sm" c="dimmed">
                <Group gap={6}><IconBrandLinkedin size={14} />LinkedIn</Group>
              </Anchor>
            </Stack>
          </Group>
        </Group>

        <Divider />
        <Group justify="space-between" py="md">
          <Text fz="xs" c="dimmed">© {new Date().getFullYear()} {settings.siteName}. All rights reserved.</Text>
          <Anchor component={Link} to="/admin" fz="xs" c="dimmed">Admin Panel</Anchor>
        </Group>
      </Container>
    </footer>
  );
}

import { Stack, Title, Text, Group, Button, TextInput, Textarea, NumberInput, Switch, Paper, Divider, SimpleGrid } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { IconCheck, IconDeviceFloppy } from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import './SettingsPage.scss';

export default function SettingsPage() {
  const { settings, updateSettings } = useBlog();

  const form = useForm({ initialValues: settings });

  const handleSave = (values: typeof settings) => {
    updateSettings(values);
    notifications.show({
      title: "Settings saved",
      message: "Your changes have been applied",
      icon: <IconCheck size={16} />,
      color: "green",
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSave)}>
      <Stack gap="xl">
        <Group justify="space-between">
          <div>
            <Title order={2} className="pageTitle">Site Settings</Title>
            <Text c="dimmed" fz="sm">Configure your blog preferences</Text>
          </div>
          <Button type="submit" leftSection={<IconDeviceFloppy size={16} />} color="violet" radius="xl">
            Save Changes
          </Button>
        </Group>

        {/* General */}
        <Paper p="xl" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">General</Text>
          <Stack gap="md">
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <TextInput label="Site Name" radius="md" {...form.getInputProps("siteName")} />
              <TextInput label="Site URL" radius="md" {...form.getInputProps("siteUrl")} />
            </SimpleGrid>
            <Textarea label="Site Description" rows={3} radius="md" {...form.getInputProps("siteDescription")} />
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <NumberInput label="Posts Per Page" min={1} max={24} radius="md" {...form.getInputProps("postsPerPage")} />
            </SimpleGrid>
          </Stack>
        </Paper>

        {/* Behaviour */}
        <Paper p="xl" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">Behaviour</Text>
          <Stack gap="lg">
            <Group justify="space-between">
              <div>
                <Text fw={500} fz="sm">Allow Comments</Text>
                <Text fz="xs" c="dimmed">Enable commenting on published posts</Text>
              </div>
              <Switch checked={form.values.allowComments} onChange={(e) => form.setFieldValue("allowComments", e.currentTarget.checked)} color="violet" />
            </Group>
            <Divider />
            <Group justify="space-between">
              <div>
                <Text fw={500} fz="sm">Maintenance Mode</Text>
                <Text fz="xs" c="dimmed">Temporarily take the blog offline</Text>
              </div>
              <Switch checked={form.values.maintenanceMode} onChange={(e) => form.setFieldValue("maintenanceMode", e.currentTarget.checked)} color="red" />
            </Group>
          </Stack>
        </Paper>

        {/* Social */}
        <Paper p="xl" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">Social Links</Text>
          <Stack gap="md">
            <TextInput label="Twitter" placeholder="https://twitter.com/..." radius="md" {...form.getInputProps("socialLinks.twitter")} />
            <TextInput label="GitHub" placeholder="https://github.com/..." radius="md" {...form.getInputProps("socialLinks.github")} />
            <TextInput label="LinkedIn" placeholder="https://linkedin.com/..." radius="md" {...form.getInputProps("socialLinks.linkedin")} />
          </Stack>
        </Paper>

        {/* SEO */}
        <Paper p="xl" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">SEO Defaults</Text>
          <Stack gap="md">
            <TextInput label="Default Meta Title" radius="md" {...form.getInputProps("seoDefaults.metaTitle")} />
            <Textarea label="Default Meta Description" rows={3} radius="md" {...form.getInputProps("seoDefaults.metaDescription")} />
          </Stack>
        </Paper>

        <Group justify="flex-end">
          <Button type="submit" leftSection={<IconDeviceFloppy size={16} />} color="violet" radius="xl" size="md">
            Save All Changes
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

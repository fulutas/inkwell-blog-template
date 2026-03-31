import { useState } from "react";
import {
  Stack, Title, Text, Group, Button, Table, Badge, ActionIcon,
  Modal, TextInput, Textarea, Select, Paper, ColorSwatch, Tooltip,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconPlus, IconEdit, IconTrash, IconCheck } from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import type { Category } from "@/types";
import './CategoriesPage.scss';

const COLORS = ["blue", "violet", "teal", "orange", "green", "red", "pink", "yellow"];

const EMPTY: Omit<Category, "id" | "postCount"> = {
  name: "", slug: "", color: "violet", description: "",
};

export default function CategoriesPage() {
  const { categories, posts, addCategory, updateCategory, deleteCategory } = useBlog();
  const [opened, { open, close }] = useDisclosure(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const form = useForm<Omit<Category, "id" | "postCount">>({
    initialValues: EMPTY,
    validate: {
      name: (v) => (!v ? "Name is required" : null),
      slug: (v) => (!v ? "Slug is required" : null),
    },
  });

  const openCreate = () => { setEditing(null); form.setValues(EMPTY); open(); };
  const openEdit = (cat: Category) => { setEditing(cat); form.setValues(cat); open(); };

  const handleSave = (values: Omit<Category, "id" | "postCount">) => {
    const postCount = posts.filter((p) => {
      const c = categories.find((c) => c.id === editing?.id);
      return c ? p.categoryId === c.id : false;
    }).length;
    if (editing) {
      updateCategory({ ...editing, ...values });
      notifications.show({ title: "Category updated", message: values.name, icon: <IconCheck size={16} />, color: "green" });
    } else {
      addCategory({ ...values, id: Date.now().toString(), postCount: 0 });
      notifications.show({ title: "Category created", message: values.name, icon: <IconCheck size={16} />, color: "green" });
    }
    close();
  };

  const handleDelete = (cat: Category) => {
    deleteCategory(cat.id);
    notifications.show({ title: "Category deleted", message: cat.name, color: "red" });
  };

  return (
    <>
      <Stack gap="xl">
        <Group justify="space-between">
          <div>
            <Title order={2} className="pageTitle">Categories</Title>
            <Text c="dimmed" fz="sm">{categories.length} categories</Text>
          </div>
          <Button leftSection={<IconPlus size={16} />} onClick={openCreate} color="violet" radius="xl">
            New Category
          </Button>
        </Group>

        <Paper radius="lg" withBorder>
          <Table.ScrollContainer minWidth={500}>
            <Table verticalSpacing="sm" horizontalSpacing="md">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Category</Table.Th>
                  <Table.Th>Slug</Table.Th>
                  <Table.Th>Posts</Table.Th>
                  <Table.Th>Description</Table.Th>
                  <Table.Th></Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {categories.map((cat) => {
                  const count = posts.filter((p) => p.categoryId === cat.id && p.status === "published").length;
                  return (
                    <Table.Tr key={cat.id}>
                      <Table.Td>
                        <Group gap="sm">
                          <Badge color={cat.color} variant="filled" size="md">{cat.name}</Badge>
                        </Group>
                      </Table.Td>
                      <Table.Td><Text fz="sm" c="dimmed" ff="monospace">{cat.slug}</Text></Table.Td>
                      <Table.Td><Badge variant="light" color="gray" size="sm">{count}</Badge></Table.Td>
                      <Table.Td><Text fz="sm" c="dimmed" lineClamp={1}>{cat.description}</Text></Table.Td>
                      <Table.Td>
                        <Group gap="xs" justify="flex-end">
                          <Tooltip label="Edit"><ActionIcon variant="subtle" onClick={() => openEdit(cat)}><IconEdit size={16} /></ActionIcon></Tooltip>
                          <Tooltip label="Delete"><ActionIcon variant="subtle" color="red" onClick={() => handleDelete(cat)}><IconTrash size={16} /></ActionIcon></Tooltip>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Paper>
      </Stack>

      <Modal opened={opened} onClose={close} title={editing ? "Edit Category" : "New Category"} radius="lg">
        <form onSubmit={form.onSubmit(handleSave)}>
          <Stack gap="md">
            <TextInput label="Name" placeholder="Category name" radius="md" {...form.getInputProps("name")} />
            <TextInput label="Slug" placeholder="category-slug" radius="md" {...form.getInputProps("slug")} />
            <Textarea label="Description" placeholder="Short description" rows={3} radius="md" {...form.getInputProps("description")} />
            <Select
              label="Color"
              data={COLORS.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) }))}
              radius="md"
              {...form.getInputProps("color")}
            />
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={close}>Cancel</Button>
              <Button type="submit" color="violet" radius="xl">{editing ? "Save" : "Create"}</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  );
}

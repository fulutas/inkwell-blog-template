import { useState } from "react";
import {
  Stack, Title, Text, Group, Button, Table, Badge, Avatar, ActionIcon,
  Modal, TextInput, Textarea, Select, Switch, MultiSelect, NumberInput,
  Paper, Tooltip, Menu,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconPlus, IconEdit, IconTrash, IconEye, IconDots,
  IconCheck, IconSearch,
} from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import { getAuthor, getCategory, formatDate, formatViews, slugify } from "@/utils";
import type { Post } from "@/types";
import './PostsPage.scss';

const EMPTY_POST: Omit<Post, "id"> = {
  title: "", slug: "", excerpt: "", content: "", coverImage: "",
  categoryId: "", authorId: "1", tags: [], readTime: 5,
  publishedAt: new Date().toISOString(), featured: false,
  status: "draft", views: 0,
};

export default function PostsPage() {
  const { posts, categories, addPost, updatePost, deletePost } = useBlog();
  const [opened, { open, close }] = useDisclosure(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [search, setSearch] = useState("");

  const form = useForm<Omit<Post, "id">>({
    initialValues: EMPTY_POST,
    validate: {
      title:    (v) => (!v ? "Title is required" : null),
      excerpt:  (v) => (!v ? "Excerpt is required" : null),
      content:  (v) => (!v ? "Content is required" : null),
      categoryId: (v) => (!v ? "Category is required" : null),
    },
  });

  const openCreate = () => {
    setEditing(null);
    form.setValues(EMPTY_POST);
    open();
  };

  const openEdit = (post: Post) => {
    setEditing(post);
    form.setValues({ ...post });
    open();
  };

  const handleSave = (values: Omit<Post, "id">) => {
    const slug = values.slug || slugify(values.title);
    if (editing) {
      updatePost({ ...editing, ...values, slug });
      notifications.show({ title: "Post updated", message: values.title, icon: <IconCheck size={16} />, color: "green" });
    } else {
      addPost({ ...values, slug, id: Date.now().toString(), publishedAt: new Date().toISOString() });
      notifications.show({ title: "Post created", message: values.title, icon: <IconCheck size={16} />, color: "green" });
    }
    close();
  };

  const handleDelete = (post: Post) => {
    deletePost(post.id);
    notifications.show({ title: "Post deleted", message: post.title, color: "red" });
  };

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  const rows = filtered.map((post) => {
    const cat = getCategory(post.categoryId, categories);
    const author = getAuthor(post.authorId);
    return (
      <Table.Tr key={post.id}>
        <Table.Td>
          <Group gap="sm">
            <Avatar src={post.coverImage} size={40} radius="md" />
            <div>
              <Text fz="sm" fw={600} lineClamp={1}>{post.title}</Text>
              <Text fz="xs" c="dimmed">{formatDate(post.publishedAt)}</Text>
            </div>
          </Group>
        </Table.Td>
        <Table.Td>
          {cat && <Badge color={cat.color} variant="light" size="sm">{cat.name}</Badge>}
        </Table.Td>
        <Table.Td>
          <Badge color={post.status === "published" ? "green" : "gray"} variant="light" size="sm">
            {post.status}
          </Badge>
        </Table.Td>
        <Table.Td><Text fz="sm" c="dimmed">{formatViews(post.views)}</Text></Table.Td>
        <Table.Td><Text fz="sm" c="dimmed">{post.readTime}m</Text></Table.Td>
        <Table.Td>
          <Group gap="xs" justify="flex-end">
            <Tooltip label="Edit"><ActionIcon variant="subtle" onClick={() => openEdit(post)}><IconEdit size={16} /></ActionIcon></Tooltip>
            <Tooltip label="Delete"><ActionIcon variant="subtle" color="red" onClick={() => handleDelete(post)}><IconTrash size={16} /></ActionIcon></Tooltip>
          </Group>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <>
      <Stack gap="xl">
        <Group justify="space-between">
          <div>
            <Title order={2} className="pageTitle">Posts</Title>
            <Text c="dimmed" fz="sm">{posts.length} total posts</Text>
          </div>
          <Button leftSection={<IconPlus size={16} />} onClick={openCreate} color="violet" radius="xl">
            New Post
          </Button>
        </Group>

        <Paper radius="lg" withBorder>
          <Group p="md" pb={0}>
            <TextInput
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftSection={<IconSearch size={16} />}
              radius="xl"
              style={{ flex: 1 }}
            />
          </Group>
          <Table.ScrollContainer minWidth={700}>
            <Table verticalSpacing="sm" horizontalSpacing="md">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Post</Table.Th>
                  <Table.Th>Category</Table.Th>
                  <Table.Th>Status</Table.Th>
                  <Table.Th>Views</Table.Th>
                  <Table.Th>Read</Table.Th>
                  <Table.Th></Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{rows}</Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Paper>
      </Stack>

      {/* Create / Edit Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title={editing ? "Edit Post" : "New Post"}
        size="lg"
        radius="lg"
      >
        <form onSubmit={form.onSubmit(handleSave)}>
          <Stack gap="md">
            <TextInput label="Title" placeholder="Post title" radius="md" {...form.getInputProps("title")} />
            <TextInput
              label="Slug"
              placeholder="auto-generated from title"
              radius="md"
              {...form.getInputProps("slug")}
            />
            <Textarea label="Excerpt" placeholder="Short description" rows={3} radius="md" {...form.getInputProps("excerpt")} />
            <Textarea label="Content (HTML)" placeholder="<h2>...</h2><p>...</p>" rows={8} radius="md" {...form.getInputProps("content")} />
            <TextInput label="Cover Image URL" placeholder="https://..." radius="md" {...form.getInputProps("coverImage")} />
            <Group grow>
              <Select
                label="Category"
                data={categories.map((c) => ({ value: c.id, label: c.name }))}
                radius="md"
                {...form.getInputProps("categoryId")}
              />
              <NumberInput label="Read Time (min)" min={1} max={60} radius="md" {...form.getInputProps("readTime")} />
            </Group>
            <MultiSelect
              label="Tags"
              data={["React", "TypeScript", "Design", "CSS", "Performance", "Architecture"]}
              placeholder="Add tags"
              radius="md"
              {...form.getInputProps("tags")}
            />
            <Group>
              <Select
                label="Status"
                data={[{ value: "draft", label: "Draft" }, { value: "published", label: "Published" }]}
                radius="md"
                style={{ flex: 1 }}
                {...form.getInputProps("status")}
              />
              <Switch
                label="Featured"
                mt="xl"
                checked={form.values.featured}
                onChange={(e) => form.setFieldValue("featured", e.currentTarget.checked)}
              />
            </Group>
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" onClick={close}>Cancel</Button>
              <Button type="submit" color="violet" radius="xl">{editing ? "Save Changes" : "Create Post"}</Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  );
}

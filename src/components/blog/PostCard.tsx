import { Card, Image, Badge, Text, Group, Avatar, ActionIcon, Anchor } from "@mantine/core";
import { Link } from "react-router";
import { IconBookmark, IconClock, IconEye } from "@tabler/icons-react";
import { getAuthor, getCategory, formatDate, formatViews } from "@/utils";
import { useBlog } from "@/context/BlogContext";
import type { Post } from "@/types";
import './PostCard.scss';

interface Props {
  post: Post;
  featured?: boolean;
}

export function PostCard({ post, featured = false }: Props) {
  const { categories } = useBlog();
  const author = getAuthor(post.authorId);
  const category = getCategory(post.categoryId, categories);

  return (
    <Card
      component={Link}
      to={`/blog/${post.slug}`}
      className="card"
      data-featured={featured || undefined}
      radius="lg"
      padding={0}
      withBorder
    >
      <Card.Section className="imageWrapper">
        <Image
          src={post.coverImage}
          alt={post.title}
          h={featured ? 320 : 220}
          className="image"
        />
        <div className="overlay" />
        {category && (
          <Badge
            color={category.color}
            variant="filled"
            className="categoryBadge"
            size="sm"
          >
            {category.name}
          </Badge>
        )}
      </Card.Section>

      <div className="content">
        <Text className="title" lineClamp={featured ? 3 : 2} fw={700}>
          {post.title}
        </Text>
        <Text fz="sm" c="dimmed" lineClamp={2} mt={8} lh={1.6}>
          {post.excerpt}
        </Text>

        <Group justify="space-between" mt="md">
          <Group gap="xs">
            <Avatar src={author?.avatar} size={28} radius="xl" />
            <div>
              <Text fz="xs" fw={600}>{author?.name}</Text>
              <Text fz="xs" c="dimmed">{formatDate(post.publishedAt)}</Text>
            </div>
          </Group>

          <Group gap="sm">
            <Group gap={4}>
              <IconClock size={13} stroke={1.5} />
              <Text fz="xs" c="dimmed">{post.readTime}m</Text>
            </Group>
            <Group gap={4}>
              <IconEye size={13} stroke={1.5} />
              <Text fz="xs" c="dimmed">{formatViews(post.views)}</Text>
            </Group>
          </Group>
        </Group>
      </div>
    </Card>
  );
}

import { Container, Title, Text, Group, Avatar, Badge, Box, Divider, SimpleGrid, Breadcrumbs, Anchor, Stack } from "@mantine/core";
import { useParams, Link, Navigate } from "react-router";
import { IconClock, IconEye, IconCalendar } from "@tabler/icons-react";
import { PostCard } from "@/components/blog/PostCard";
import { useBlog } from "@/context/BlogContext";
import { getAuthor, getCategory, formatDate, formatViews, getRelatedPosts } from "@/utils";
import './BlogDetailPage.scss';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { posts, categories } = useBlog();

  const post = posts.find((p) => p.slug === slug && p.status === "published");
  if (!post) return <Navigate to="/blog" replace />;

  const author = getAuthor(post.authorId);
  const category = getCategory(post.categoryId, categories);
  const related = getRelatedPosts(post, posts);

  return (
    <>
      {/* Hero */}
      <Box className="hero" style={{ backgroundImage: `url(${post.coverImage})` }}>
        <div className="heroOverlay" />
        <Container size="md" className="heroContent" py={{ base: 60, md: 100 }}>
          <Stack gap="lg">
            <Breadcrumbs className="breadcrumbs">
              <Anchor component={Link} to="/" c="white" fz="sm">Home</Anchor>
              <Anchor component={Link} to="/blog" c="white" fz="sm">Blog</Anchor>
              <Text c="rgba(255,255,255,0.7)" fz="sm" lineClamp={1}>{post.title}</Text>
            </Breadcrumbs>
            {category && <Badge color={category.color} variant="filled" size="sm" tt="uppercase" fw={700} fz={10} ls={1}>{category.name}</Badge>}
            <Title className="heroTitle">{post.title}</Title>
            <Text c="rgba(255,255,255,0.85)" fz="lg" lh={1.6}>{post.excerpt}</Text>
            <Group gap="xl">
              <Group gap="xs">
                <Avatar src={author?.avatar} size={36} radius="xl" />
                <div>
                  <Text fw={600} fz="sm" c="white">{author?.name}</Text>
                  <Text fz="xs" c="rgba(255,255,255,0.7)">{author?.role}</Text>
                </div>
              </Group>
              <Group gap="md">
                <Group gap={5}><IconCalendar size={14} color="rgba(255,255,255,0.7)" /><Text fz="xs" c="rgba(255,255,255,0.7)">{formatDate(post.publishedAt)}</Text></Group>
                <Group gap={5}><IconClock size={14} color="rgba(255,255,255,0.7)" /><Text fz="xs" c="rgba(255,255,255,0.7)">{post.readTime} min read</Text></Group>
                <Group gap={5}><IconEye size={14} color="rgba(255,255,255,0.7)" /><Text fz="xs" c="rgba(255,255,255,0.7)">{formatViews(post.views)} views</Text></Group>
              </Group>
            </Group>
          </Stack>
        </Container>
      </Box>

      {/* Content */}
      <Container size="md" py="xl">
        <Box
          className="post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <Divider my="xl" />

        {/* Tags */}
        <Group gap="xs" mb="xl">
          <Text fz="sm" fw={600} c="dimmed">Tags:</Text>
          {post.tags.map((tag) => (
            <Badge key={tag} variant="light" color="violet" radius="xl">{tag}</Badge>
          ))}
        </Group>

        {/* Author card */}
        <Box className="authorCard" p="xl" mb="xl">
          <Group align="flex-start" gap="md">
            <Avatar src={author?.avatar} size={64} radius="xl" />
            <div>
              <Text fw={700} fz="lg" className="authorName">{author?.name}</Text>
              <Text fz="sm" c="violet" fw={500} mb={8}>{author?.role}</Text>
              <Text fz="sm" c="dimmed" lh={1.7}>{author?.bio}</Text>
            </div>
          </Group>
        </Box>
      </Container>

      {/* Related posts */}
      {related.length > 0 && (
        <Box className="relatedSection" py="xl">
          <Container size="xl">
            <Text fz="xs" fw={700} tt="uppercase" c="violet" ls={2} mb="xs">Continue Reading</Text>
            <Title order={3} className="relatedTitle" mb="xl">Related Articles</Title>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
              {related.map((p) => <PostCard key={p.id} post={p} />)}
            </SimpleGrid>
          </Container>
        </Box>
      )}
    </>
  );
}

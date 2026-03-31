import { Container, Title, Text, SimpleGrid, Group, Badge, Button, Stack, Box, Divider } from "@mantine/core";
import { Link, useNavigate } from "react-router";
import { IconArrowRight } from "@tabler/icons-react";
import { PostCard } from "@/components/blog/PostCard";
import { useBlog } from "@/context/BlogContext";
import './HomePage.scss';

export default function HomePage() {
  const { posts, categories } = useBlog();
  const navigate = useNavigate();
  const published = posts.filter((p) => p.status === "published");
  const featured = published.filter((p) => p.featured).slice(0, 2);
  const recent = published.filter((p) => !p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <Box className="hero">
        <Container size="xl" py={{ base: 80, md: 120 }}>
          <Stack gap="lg" maw={680}>
            <Group gap="xs">
              <Badge variant="dot" color="violet" size="sm">New Posts Weekly</Badge>
            </Group>
            <Title className="heroTitle" order={1}>
              Where Code Meets{" "}
              <Text span className="heroAccent" inherit>Craft</Text>
            </Title>
            <Text fz={{ base: "lg", md: "xl" }} c="dimmed" lh={1.7} maw={500}>
              Thoughtful writing on technology, design, and the art of building software that lasts.
            </Text>
            <Group>
              <Button
                component={Link}
                to="/blog"
                size="lg"
                radius="xl"
                rightSection={<IconArrowRight size={18} />}
                variant="filled"
                color="violet"
              >
                Read the Blog
              </Button>
              <Button
                component={Link}
                to="/blog?category=technology"
                size="lg"
                radius="xl"
                variant="light"
                color="violet"
              >
                Explore Topics
              </Button>
            </Group>
          </Stack>
        </Container>
      </Box>

      {/* Featured */}
      {featured.length > 0 && (
        <Container size="xl" py="xl">
          <Group justify="space-between" mb="xl">
            <div>
              <Text fz="xs" fw={700} tt="uppercase" c="violet" ls={2}>Featured</Text>
              <Title order={2} className="sectionTitle">Editor's Picks</Title>
            </div>
            <Button component={Link} to="/blog" variant="subtle" rightSection={<IconArrowRight size={16} />}>
              View all
            </Button>
          </Group>
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
            {featured.map((post) => (
              <PostCard key={post.id} post={post} featured />
            ))}
          </SimpleGrid>
        </Container>
      )}

      {/* Categories */}
      <Box className="categoriesSection">
        <Container size="xl" py="xl">
          <Text fz="xs" fw={700} tt="uppercase" c="violet" ls={2} mb="xs">Browse By Topic</Text>
          <Title order={2} className="sectionTitle" mb="xl">Explore Categories</Title>
          <SimpleGrid cols={{ base: 2, sm: 3, md: 5 }} spacing="md">
            {categories.map((cat) => (
              <Box
                key={cat.id}
                className="categoryCard"
                onClick={() => navigate(`/blog?category=${cat.slug}`)}
              >
                <Badge color={cat.color} size="xl" variant="light" radius="md" fullWidth className="categoryBadge">
                  {cat.name}
                </Badge>
                <Text fz="xs" c="dimmed" mt={8} ta="center">{cat.postCount} articles</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Recent */}
      <Container size="xl" py="xl">
        <Group justify="space-between" mb="xl">
          <div>
            <Text fz="xs" fw={700} tt="uppercase" c="violet" ls={2}>Latest</Text>
            <Title order={2} className="sectionTitle">Recent Posts</Title>
          </div>
          <Button component={Link} to="/blog" variant="subtle" rightSection={<IconArrowRight size={16} />}>
            View all
          </Button>
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {recent.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </SimpleGrid>
      </Container>
    </>
  );
}

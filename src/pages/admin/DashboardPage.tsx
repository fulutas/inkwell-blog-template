import { SimpleGrid, Paper, Text, Title, Group, Badge, Table, Avatar, Progress, Stack, Box } from "@mantine/core";
import { IconArticle, IconEye, IconCategory, IconTrendingUp } from "@tabler/icons-react";
import { useBlog } from "@/context/BlogContext";
import { getAuthor, getCategory, formatViews, formatDate } from "@/utils";
import './DashboardPage.scss';

interface StatCardProps {
  label: string;
  value: string;
  icon: React.FC<{ size: number; stroke: number }>;
  color: string;
  trend?: string;
}

function StatCard({ label, value, icon: Icon, color, trend }: StatCardProps) {
  return (
    <Paper p="lg" radius="lg" withBorder className="statCard">
      <Group justify="space-between" mb="xs">
        <Text fz="sm" c="dimmed" fw={500}>{label}</Text>
        <Box className="statIcon" data-color={color}>
          <Icon size={18} stroke={1.5} />
        </Box>
      </Group>
      <Text fz="2xl" fw={800} className="statValue">{value}</Text>
      {trend && <Text fz="xs" c="green" mt={4}>{trend}</Text>}
    </Paper>
  );
}

export default function DashboardPage() {
  const { posts, categories } = useBlog();
  const published = posts.filter((p) => p.status === "published");
  const drafts = posts.filter((p) => p.status === "draft");
  const totalViews = posts.reduce((acc, p) => acc + p.views, 0);
  const topPosts = [...published].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <Stack gap="xl">
      <div>
        <Title order={2} className="pageTitle">Dashboard</Title>
        <Text c="dimmed" fz="sm">Overview of your blog performance</Text>
      </div>

      {/* Stats */}
      <SimpleGrid cols={{ base: 2, md: 4 }} spacing="md">
        <StatCard label="Published Posts" value={String(published.length)} icon={IconArticle} color="violet" trend="+2 this month" />
        <StatCard label="Total Views" value={formatViews(totalViews)} icon={IconEye} color="blue" trend="+12% vs last month" />
        <StatCard label="Categories" value={String(categories.length)} icon={IconCategory} color="teal" />
        <StatCard label="Drafts" value={String(drafts.length)} icon={IconTrendingUp} color="orange" />
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        {/* Top posts table */}
        <Paper p="lg" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">Top Posts by Views</Text>
          <Stack gap="md">
            {topPosts.map((post, i) => {
              const cat = getCategory(post.categoryId, categories);
              const maxViews = topPosts[0]?.views ?? 1;
              return (
                <div key={post.id}>
                  <Group justify="space-between" mb={6}>
                    <Group gap="xs">
                      <Text fz="xs" c="dimmed" w={16} ta="center">{i + 1}</Text>
                      <Text fz="sm" fw={500} lineClamp={1} style={{ flex: 1 }}>{post.title}</Text>
                    </Group>
                    <Text fz="xs" fw={600} c="dimmed">{formatViews(post.views)}</Text>
                  </Group>
                  <Progress value={(post.views / maxViews) * 100} size="xs" color={cat?.color ?? "violet"} radius="xl" />
                </div>
              );
            })}
          </Stack>
        </Paper>

        {/* Recent posts */}
        <Paper p="lg" radius="lg" withBorder>
          <Text fw={700} fz="md" mb="lg" className="sectionTitle">Recent Posts</Text>
          <Stack gap="sm">
            {posts.slice(0, 5).map((post) => {
              const author = getAuthor(post.authorId);
              const cat = getCategory(post.categoryId, categories);
              return (
                <Group key={post.id} justify="space-between" gap="xs">
                  <Group gap="sm" style={{ flex: 1, overflow: "hidden" }}>
                    <Avatar src={author?.avatar} size={32} radius="xl" />
                    <div style={{ overflow: "hidden" }}>
                      <Text fz="sm" fw={500} truncate>{post.title}</Text>
                      <Text fz="xs" c="dimmed">{formatDate(post.publishedAt)}</Text>
                    </div>
                  </Group>
                  <Badge
                    color={post.status === "published" ? "green" : "gray"}
                    variant="light"
                    size="xs"
                  >
                    {post.status}
                  </Badge>
                </Group>
              );
            })}
          </Stack>
        </Paper>
      </SimpleGrid>

      {/* Category breakdown */}
      <Paper p="lg" radius="lg" withBorder>
        <Text fw={700} fz="md" mb="lg" className="sectionTitle">Posts by Category</Text>
        <SimpleGrid cols={{ base: 2, sm: 3, md: 5 }} spacing="md">
          {categories.map((cat) => {
            const count = posts.filter((p) => p.categoryId === cat.id && p.status === "published").length;
            return (
              <Paper key={cat.id} p="md" radius="lg" withBorder ta="center">
                <Badge color={cat.color} variant="light" size="lg" mb="xs" fullWidth>{cat.name}</Badge>
                <Text fz="xl" fw={800}>{count}</Text>
                <Text fz="xs" c="dimmed">published</Text>
              </Paper>
            );
          })}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}

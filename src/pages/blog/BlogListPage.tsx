import { useState, useMemo } from "react";
import { Container, Title, Text, SimpleGrid, Stack, TextInput, Pagination, Group, Select, Box } from "@mantine/core";
import { useSearchParams } from "react-router";
import { IconSearch } from "@tabler/icons-react";
import { useDebouncedValue } from "@mantine/hooks";
import { PostCard } from "@/components/blog/PostCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { useBlog } from "@/context/BlogContext";
import './BlogListPage.scss';

const POSTS_PER_PAGE = 6;

export default function BlogListPage() {
  const { posts, categories, settings } = useBlog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 300);
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const activeCategory = searchParams.get("category");

  const filteredPosts = useMemo(() => {
    let result = posts.filter((p) => p.status === "published");
    if (activeCategory) {
      const cat = categories.find((c) => c.slug === activeCategory);
      if (cat) result = result.filter((p) => p.categoryId === cat.id);
    }
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (sort === "newest") result = [...result].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    else if (sort === "oldest") result = [...result].sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
    else if (sort === "popular") result = [...result].sort((a, b) => b.views - a.views);
    return result;
  }, [posts, categories, activeCategory, debouncedSearch, sort]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginated = filteredPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const handleCategoryChange = (slug: string | null) => {
    if (slug) setSearchParams({ category: slug });
    else setSearchParams({});
    setPage(1);
  };

  return (
    <>
      <Box className="pageHeader">
        <Container size="xl" py="xl">
          <Stack gap="md" align="center" ta="center">
            <Text fz="xs" fw={700} tt="uppercase" c="violet" ls={2}>All Articles</Text>
            <Title order={1} className="title">The Blog</Title>
            <Text c="dimmed" maw={480}>{settings.siteDescription}</Text>
          </Stack>
        </Container>
      </Box>

      <Container size="xl" py="xl">
        {/* Filters */}
        <Stack gap="lg" mb="xl">
          <CategoryFilter categories={categories} active={activeCategory} onChange={handleCategoryChange} />
          <Group>
            <TextInput
              placeholder="Search articles..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              leftSection={<IconSearch size={16} />}
              radius="xl"
              style={{ flex: 1 }}
            />
            <Select
              value={sort}
              onChange={(v) => { setSort(v ?? "newest"); setPage(1); }}
              data={[
                { value: "newest", label: "Newest First" },
                { value: "oldest", label: "Oldest First" },
                { value: "popular", label: "Most Popular" },
              ]}
              radius="xl"
              w={160}
            />
          </Group>
          <Text fz="sm" c="dimmed">{filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""} found</Text>
        </Stack>

        {/* Grid */}
        {paginated.length > 0 ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {paginated.map((post) => <PostCard key={post.id} post={post} />)}
          </SimpleGrid>
        ) : (
          <Stack align="center" py={80}>
            <Text fz="xl" fw={600}>No articles found</Text>
            <Text c="dimmed">Try adjusting your search or filter.</Text>
          </Stack>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Group justify="center" mt="xl">
            <Pagination total={totalPages} value={page} onChange={setPage} radius="xl" />
          </Group>
        )}
      </Container>
    </>
  );
}

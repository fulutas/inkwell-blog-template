import { authors, categories } from '@/data/seed';
import type { Post } from '@/types';

export function getAuthor(authorId: string) {
  return authors.find((a) => a.id === authorId);
}

export function getCategory(categoryId: string, cats = categories) {
  return cats.find((c) => c.id === categoryId);
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(dateStr));
}

export function formatViews(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function getRelatedPosts(post: Post, allPosts: Post[], limit = 3): Post[] {
  return allPosts
    .filter((p) => p.id !== post.id && p.status === 'published' && p.categoryId === post.categoryId)
    .slice(0, limit);
}

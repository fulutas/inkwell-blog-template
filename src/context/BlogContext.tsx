import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { posts as seedPosts, categories as seedCategories, siteSettings as seedSettings } from '@/data/seed';
import type { Post, Category, SiteSettings } from '@/types';

interface BlogContextValue {
  posts: Post[];
  categories: Category[];
  settings: SiteSettings;
  addPost: (post: Post) => void;
  updatePost: (post: Post) => void;
  deletePost: (id: string) => void;
  addCategory: (category: Category) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  updateSettings: (settings: SiteSettings) => void;
}

const BlogContext = createContext<BlogContextValue | null>(null);

export function BlogProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(seedPosts);
  const [categories, setCategories] = useState<Category[]>(seedCategories);
  const [settings, setSettings] = useState<SiteSettings>(seedSettings);

  const addPost = useCallback((post: Post) => setPosts((prev) => [post, ...prev]), []);
  const updatePost = useCallback((post: Post) => setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p))), []);
  const deletePost = useCallback((id: string) => setPosts((prev) => prev.filter((p) => p.id !== id)), []);

  const addCategory = useCallback((cat: Category) => setCategories((prev) => [...prev, cat]), []);
  const updateCategory = useCallback((cat: Category) => setCategories((prev) => prev.map((c) => (c.id === cat.id ? cat : c))), []);
  const deleteCategory = useCallback((id: string) => setCategories((prev) => prev.filter((c) => c.id !== id)), []);

  const updateSettings = useCallback((s: SiteSettings) => setSettings(s), []);

  return (
    <BlogContext.Provider value={{ posts, categories, settings, addPost, updatePost, deletePost, addCategory, updateCategory, deleteCategory, updateSettings }}>
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error('useBlog must be used within BlogProvider');
  return ctx;
}

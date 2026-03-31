export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
  description: string;
  postCount: number;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  authorId: string;
  tags: string[];
  readTime: number;
  publishedAt: string;
  featured: boolean;
  status: 'draft' | 'published';
  views: number;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  postsPerPage: number;
  allowComments: boolean;
  maintenanceMode: boolean;
  socialLinks: {
    twitter: string;
    github: string;
    linkedin: string;
  };
  seoDefaults: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface AdminUser {
  username: string;
  email: string;
  role: 'admin' | 'editor';
}

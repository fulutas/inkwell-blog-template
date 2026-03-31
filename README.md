# Inkwell — Modern Blog

A production-grade blog application built with React 19, Mantine v8, React Router v7, Webpack 5, and SWC.

## Stack

| Tool | Version |
|------|---------|
| React | 19 |
| Mantine | 8 |
| React Router | 7 |
| Webpack | 5 |
| SWC | latest |
| TypeScript | 5 |
| SCSS | PostCSS preset-mantine |

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build → /dist
```

## Admin Panel

Navigate to `/admin`  
Credentials: **admin** / **inkwell2025**

## Project Structure

```
src/
├── components/
│   ├── admin/       # AdminLayout
│   ├── blog/        # PostCard, CategoryFilter
│   ├── layout/      # Header, Footer, PublicLayout
│   └── shared/      # ProtectedRoute
├── context/
│   ├── AuthContext.tsx   # Mock authentication
│   └── BlogContext.tsx   # Posts/categories CRUD state
├── data/
│   └── seed.ts      # 8 posts, 5 categories, 3 authors
├── pages/
│   ├── blog/        # HomePage, BlogListPage, BlogDetailPage
│   └── admin/       # LoginPage, DashboardPage, PostsPage, CategoriesPage, SettingsPage
├── styles/
│   ├── global.scss
│   └── _variables.scss
├── types/index.ts
├── utils/index.ts
├── AppRouter.tsx
└── main.tsx
```

## Features

### Public Blog
- **Home Page** — Hero, featured posts, category browser, recent posts
- **Blog List** — Category filter, search, sort, pagination
- **Blog Detail** — Full post, author card, related posts

### Admin Panel (`/admin`)
- **Dashboard** — Stats, top posts by views, category breakdown
- **Posts** — Create, edit, delete posts with rich form
- **Categories** — CRUD for categories with color picker
- **Settings** — Site name, description, social links, SEO, behaviour toggles

### Design
- `Playfair Display` (serif) for headings — editorial feel
- `DM Sans` for body — clean readability
- `auto` color scheme — respects OS preference (light/dark)
- Mantine v8 CSS variables throughout
- BEM-structured SCSS modules per component


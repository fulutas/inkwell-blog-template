import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { LoadingOverlay } from "@mantine/core";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ProtectedRoute } from "@/components/shared/ProtectedRoute";

const HomePage       = lazy(() => import("@/pages/blog/HomePage"));
const BlogListPage   = lazy(() => import("@/pages/blog/BlogListPage"));
const BlogDetailPage = lazy(() => import("@/pages/blog/BlogDetailPage"));
const LoginPage      = lazy(() => import("@/pages/admin/LoginPage"));
const DashboardPage  = lazy(() => import("@/pages/admin/DashboardPage"));
const PostsPage      = lazy(() => import("@/pages/admin/PostsPage"));
const CategoriesPage = lazy(() => import("@/pages/admin/CategoriesPage"));
const SettingsPage   = lazy(() => import("@/pages/admin/SettingsPage"));

function Fallback() {
  return <LoadingOverlay visible overlayProps={{ blur: 2 }} />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Fallback />}>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
          </Route>

          {/* Admin auth */}
          <Route path="/admin" element={<LoginPage />} />

          {/* Admin protected */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard"  element={<DashboardPage />} />
            <Route path="posts"       element={<PostsPage />} />
            <Route path="categories"  element={<CategoriesPage />} />
            <Route path="settings"    element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

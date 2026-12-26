import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider } from "@/context/AuthContext";
import { useAuth } from "@/context/useAuth";
import { AdminContentProvider } from "@/context/AdminContentContext";
import { NotificationsProvider } from "@/features/notifications/context/NotificationsContext";

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { AdminLayout } from "./features/admin/components/AdminLayout";

import HomePage from "./pages/HomePage";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

import AdminArticlesPage from "./pages/admin/AdminArticlesPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminNotificationsPage from "./pages/admin/AdminNotificationsPage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";
import AdminEditArticlePage from "./pages/admin/AdminEditArticlePage";
import AdminCreateArticlePage from "./pages/admin/AdminCreateArticlePage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RequireAuth({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" replace />;
}

function RequireAdmin({ children }) {
  const { currentUser } = useAuth();
  return currentUser?.role === "admin" ? children : <Navigate to="/" replace />;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F1EA] text-[#141311]">
      <ScrollToTop />
      {!isAdminRoute && <Navbar />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:postId" element={<ViewPostPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route
            path="/reset-password"
            element={
              <RequireAuth>
                <ResetPasswordPage />
              </RequireAuth>
            }
          />

          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route index element={<Navigate to="articles" replace />} />
            <Route path="articles" element={<AdminArticlesPage />} />
            <Route
              path="articles/:articleId/edit"
              element={<AdminEditArticlePage />}
            />
            <Route path="articles/new" element={<AdminCreateArticlePage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
            <Route path="notifications" element={<AdminNotificationsPage />} />
            <Route path="reset-password" element={<AdminResetPasswordPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
      <Toaster
        position="bottom-right"
        visibleToasts={1}
        toastOptions={{
          className:
            "rounded-2xl border border-[#C6A87C]/45 bg-[#141311] text-[#F4F1EA] shadow-[0_18px_45px_rgba(20,19,17,0.35)]",
        }}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AdminContentProvider>
          <NotificationsProvider>
            <AppLayout />
          </NotificationsProvider>
        </AdminContentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

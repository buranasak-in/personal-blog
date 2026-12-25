import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

import { HeroSection } from "./features/articles/components/HeroSection";
import { TrendingArticlesSection } from "./features/articles/components/TrendingArticlesSection";
import ArticleSection from "./features/articles/components/ArticleSection";
import { INITIAL_MOCK_USERS } from "./features/auth/data/mockUsers";

import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

import { AdminLayout } from "./features/admin/components/AdminLayout";
import AdminArticlesPage from "./pages/admin/AdminArticlesPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminNotificationsPage from "./pages/admin/AdminNotificationsPage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";
import AdminEditArticlePage from "./pages/admin/AdminEditArticlePage";

import {
  INITIAL_ADMIN_ARTICLES,
  INITIAL_ADMIN_CATEGORIES,
} from "./features/admin/data/mockAdminData";
import AdminCreateArticlePage from "./pages/admin/AdminCreateArticlePage";

import { NotificationsProvider } from "@/context/NotificationsContext";

function HomePage() {
  return (
    <div className="animate-editorial-enter">
      <HeroSection />
      <TrendingArticlesSection />
      <ArticleSection />
    </div>
  );
}

function IntroCurtain({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 650);
    const t2 = setTimeout(() => onDone(), 1150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141311] text-[#F4F1EA] transition-opacity duration-500 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="font-editorial text-5xl font-semibold tracking-wide">
        LJ<span className="text-[#C6A87C]">.</span>
      </span>
      <div className="mt-3 h-px w-16 bg-[#C6A87C]/70" />
    </div>
  );
}

function AppContent() {
  const [users, setUsers] = useState(INITIAL_MOCK_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const [showIntro, setShowIntro] = useState(
    () => !sessionStorage.getItem("lj_intro_seen"),
  );

  const [articles, setArticles] = useState(INITIAL_ADMIN_ARTICLES);
  const [categories, setCategories] = useState(INITIAL_ADMIN_CATEGORIES);

  const handleRegisterUser = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const syncUserState = (updater) => {
    if (!currentUser) return;
    const nextUser = updater(currentUser);
    setCurrentUser(nextUser);
    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.email.toLowerCase() === currentUser.email.toLowerCase()
          ? nextUser
          : u,
      ),
    );
  };

  const handleSaveProfile = (updatedFields) => {
    syncUserState((prev) => ({ ...prev, ...updatedFields }));
  };

  const handleResetPassword = (newPassword) => {
    syncUserState((prev) => ({ ...prev, password: newPassword }));
  };

  const handleCreateArticle = (newArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
  };

  const handleAddCategory = (name) => {
    setCategories((prev) => (prev.includes(name) ? prev : [...prev, name]));
  };

  const handleRenameCategory = (oldName, newName) => {
    setCategories((prev) =>
      prev.map((cat) => (cat === oldName ? newName : cat)),
    );
    setArticles((prev) =>
      prev.map((article) =>
        article.category === oldName
          ? { ...article, category: newName }
          : article,
      ),
    );
  };

  const handleDeleteCategory = (name) => {
    setCategories((prev) => prev.filter((cat) => cat !== name));
  };

  const handleUpdateArticle = (updatedArticle) => {
    setArticles((prev) =>
      prev.map((item) =>
        item.id === updatedArticle.id ? updatedArticle : item,
      ),
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f5ed]">
      {showIntro && location.pathname === "/" && (
        <IntroCurtain
          onDone={() => {
            sessionStorage.setItem("lj_intro_seen", "1");
            setShowIntro(false);
          }}
        />
      )}

      {!isAdminRoute && (
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
      )}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:postId" element={<ViewPostPage />} />
          <Route
            path="/signup"
            element={
              <SignUpPage
                existingUsers={users}
                onRegister={handleRegisterUser}
              />
            }
          />
          <Route
            path="/login"
            element={
              <LoginPage
                existingUsers={users}
                onLoginSuccess={handleLoginSuccess}
              />
            }
          />
          <Route
            path="/profile"
            element={
              currentUser ? (
                <ProfilePage
                  user={currentUser}
                  onSaveProfile={handleSaveProfile}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/reset-password"
            element={
              currentUser ? (
                <ResetPasswordPage
                  user={currentUser}
                  onResetPassword={handleResetPassword}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/admin"
            element={
              currentUser?.role === "admin" ? (
                <AdminLayout onLogout={handleLogout} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          >
            <Route index element={<Navigate to="articles" replace />} />
            <Route
              path="articles"
              element={
                <AdminArticlesPage
                  articles={articles}
                  categories={categories}
                  onDeleteArticle={(id) =>
                    setArticles((prev) => prev.filter((item) => item.id !== id))
                  }
                />
              }
            />
            <Route
              path="articles/:articleId/edit"
              element={
                <AdminEditArticlePage
                  articles={articles}
                  categories={categories}
                  onUpdateArticle={handleUpdateArticle}
                  onDeleteArticle={(id) =>
                    setArticles((prev) => prev.filter((item) => item.id !== id))
                  }
                />
              }
            />
            <Route
              path="articles/new"
              element={
                <AdminCreateArticlePage
                  categories={categories}
                  currentUser={currentUser}
                  onCreateArticle={handleCreateArticle}
                />
              }
            />
            <Route
              path="categories"
              element={
                <AdminCategoriesPage
                  categories={categories}
                  articles={articles}
                  onAddCategory={handleAddCategory}
                  onRenameCategory={handleRenameCategory}
                  onDeleteCategory={handleDeleteCategory}
                />
              }
            />

            <Route
              path="profile"
              element={
                <AdminProfilePage
                  user={currentUser}
                  onSaveProfile={handleSaveProfile}
                />
              }
            />
            <Route path="notifications" element={<AdminNotificationsPage />} />
            <Route
              path="reset-password"
              element={
                <AdminResetPasswordPage
                  user={currentUser}
                  onResetPassword={handleResetPassword}
                />
              }
            />
          </Route>

          {/* ต้องอยู่ล่างสุดเสมอ */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
      <Toaster position="bottom-right" visibleToasts={1} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NotificationsProvider>
        <AppContent />
      </NotificationsProvider>
    </BrowserRouter>
  );
}

export default App;

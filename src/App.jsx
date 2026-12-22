import { useState } from "react";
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

function HomePage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  );
}

function AppContent() {
  const [users, setUsers] = useState(INITIAL_MOCK_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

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

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F8F6]">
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
                <AdminArticlesPage currentUser={currentUser} users={users} />
              }
            />
            <Route path="categories" element={<AdminCategoriesPage />} />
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
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

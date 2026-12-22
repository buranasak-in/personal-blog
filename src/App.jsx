import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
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
import AdminPage from "./pages/AdminPage";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  );
}

function App() {
  const [users, setUsers] = useState(INITIAL_MOCK_USERS);
  const [currentUser, setCurrentUser] = useState(null);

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

    setCurrentUser((prev) => {
      if (!prev) return null;
      const nextUser = updater(prev);
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.email.toLowerCase() === prev.email.toLowerCase() ? nextUser : u,
        ),
      );
      return nextUser;
    });
  };

  const handleSaveProfile = (updatedFields) => {
    syncUserState((prev) => ({ ...prev, ...updatedFields }));
  };

  const handleResetPassword = (newPassword) => {
    syncUserState((prev) => ({ ...prev, password: newPassword }));
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#F9F8F6]">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />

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
                  <AdminPage currentUser={currentUser} users={users} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <Toaster position="bottom-right" visibleToasts={1} />
      </div>
    </BrowserRouter>
  );
}

export default App;

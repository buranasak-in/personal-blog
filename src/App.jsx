import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

  const handleRegisterUser = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#F9F8F6]">
        <Navbar />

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
              element={<LoginPage existingUsers={users} />}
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

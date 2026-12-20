import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { HeroSection } from "./features/articles/components/HeroSection";
import ArticleSection from "./features/articles/components/ArticleSection";
import { Footer } from "./components/layout/Footer";
import ViewPostPage from "./pages/ViewPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Toaster } from "sonner";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />

      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;

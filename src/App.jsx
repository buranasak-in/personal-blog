import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import { Footer } from "./components/Footer";
import { ViewPostPage } from "./components/ViewPostPage";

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
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

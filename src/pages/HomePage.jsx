import { useCallback, useEffect, useState } from "react";
import { HeroSection } from "@/features/articles/components/HeroSection";
import { TrendingArticlesSection } from "@/features/articles/components/TrendingArticlesSection";
import ArticleSection from "@/features/articles/components/ArticleSection";

const INTRO_STORAGE_KEY = "lj_intro_seen";

function readIntroSeen() {
  try {
    return Boolean(sessionStorage.getItem(INTRO_STORAGE_KEY));
  } catch {
    return false;
  }
}

function writeIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // ignore storage errors in restricted contexts
  }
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

export function HomePage() {
  const [showIntro, setShowIntro] = useState(() => !readIntroSeen());

  const handleDoneIntro = useCallback(() => {
    writeIntroSeen();
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <IntroCurtain onDone={handleDoneIntro} />}
      <div className="animate-editorial-enter">
        <HeroSection />
        <TrendingArticlesSection />
        <ArticleSection />
      </div>
    </>
  );
}

export default HomePage;

import { useState } from "react";
import { ARTICLE_CATEGORIES } from "@/features/articles/constants/articles";
import { useArticlesFeed } from "../hooks/useArticlesFeed";
import { ArticleCategoryBar } from "./ArticleCategoryBar";
import { ArticleSearchBox } from "./ArticleSearchBox";
import { BlogCard } from "./BlogCard";

export function ArticleSection() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [resetSearchSignal, setResetSearchSignal] = useState(0);

  const isSearchMode = searchKeyword.length > 0;

  const {
    category,
    posts,
    isLoading,
    isLoadingMore,
    error,
    hasMorePosts,
    selectCategory,
    loadMorePosts,
  } = useArticlesFeed({ pause: isSearchMode });

  const clearSearchMode = ({ bumpSignal = false } = {}) => {
    setSearchKeyword("");
    setSearchResults([]);
    if (bumpSignal) {
      setResetSearchSignal((prev) => prev + 1);
    }
  };

  const handleSearchSubmit = (keyword, matchedPosts) => {
    setSearchKeyword(keyword);
    setSearchResults(matchedPosts);
  };

  const handleSearchClear = () => {
    clearSearchMode({ bumpSignal: false });
  };

  const handleCategoryChange = (nextCategory) => {
    clearSearchMode({ bumpSignal: true });
    selectCategory(nextCategory);
  };

  const displayedPosts = isSearchMode ? searchResults : posts;

  return (
    <section
      id="latest-articles"
     className="w-full scroll-mt-20 bg-linear-to-b from-[#E4D9C6] via-[#EFE8DC] to-[#f9f8f4] text-[#1C1A17]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        {/* Editorial Header */}
        <div className="mb-8 flex flex-col gap-2 border-b border-[#E5E1D8] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9A7B4F] uppercase">
              Curated Archive
            </p>
            <h2 className="font-editorial mt-1 text-4xl font-medium tracking-tight text-[#141311] sm:text-[42px]">
              Latest articles
            </h2>
          </div>

          <div className="hidden h-px w-24 bg-[#C6A87C]/60 sm:block" />
        </div>

        {/* Filter & Search Toolbar */}
        <div className="rounded-xl border border-[#E5E1D8] bg-[#F4F1EA]/70 p-4 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <ArticleCategoryBar
              categories={ARTICLE_CATEGORIES}
              activeCategory={category}
              isSearchMode={isSearchMode}
              onSelectCategory={handleCategoryChange}
              className="order-2 md:order-1"
            />

            <ArticleSearchBox
              className="order-1 w-full max-w-none md:order-2 md:w-72"
              onSearchSubmit={handleSearchSubmit}
              onSearchClear={handleSearchClear}
              resetSignal={resetSearchSignal}
            />
          </div>
        </div>

        {isLoading && !isSearchMode ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-2.5 py-16 text-xs font-medium tracking-wide text-[#7A756E]">
            <span className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#C6A87C]" />
            <span>Loading...</span>
          </div>
        ) : error && !isSearchMode ? (
          <div className="mt-10 border border-red-200/80 bg-red-50/50 py-12 text-center text-sm text-red-700">
            {error}
          </div>
        ) : displayedPosts.length === 0 ? (
          <div className="mt-10 border border-[#E5E1D8] bg-[#F4F1EA]/40 py-12 text-center text-sm text-[#7A756E]">
            No articles found.
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2">
              {displayedPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  id={post.id}
                  image={post.image}
                  category={post.category}
                  title={post.title}
                  description={post.description}
                  author={post.author}
                  date={post.date}
                  avatar={post.avatar}
                />
              ))}
            </div>

            {hasMorePosts && (
              <div className="mt-14 flex justify-center">
                <button
                  type="button"
                  disabled={isLoadingMore}
                  onClick={loadMorePosts}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#141311]/25 bg-transparent px-8 py-3 text-xs font-medium tracking-[0.16em] text-[#141311] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#141311] hover:text-[#F4F1EA] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoadingMore && (
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-[#C6A87C]/40 border-t-[#C6A87C]" />
                  )}
                  <span>{isLoadingMore ? "Loading..." : "View more"}</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default ArticleSection;

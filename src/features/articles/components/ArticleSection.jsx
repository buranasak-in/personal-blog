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
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-[#26231E]">
        Latest articles
      </h2>

      <div className="rounded-2xl bg-[#EFEEEC] p-4 sm:px-6 sm:py-4">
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
        <div className="mt-8 flex flex-col items-center justify-center gap-2.5 py-16 text-xs font-medium tracking-wide text-[#7A756E]">
          <span className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#7A756E]" />
          <span>Loading...</span>
        </div>
      ) : error && !isSearchMode ? (
        <div className="mt-8 py-12 text-center text-sm text-red-600">
          {error}
        </div>
      ) : displayedPosts.length === 0 ? (
        <div className="mt-8 py-12 text-center text-sm text-[#7A756E]">
          No articles found.
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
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
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                disabled={isLoadingMore}
                onClick={loadMorePosts}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#aaa49d] bg-white px-7 py-3 text-sm font-medium text-[#26231E] transition-all duration-150 hover:scale-102 hover:border-[#7A756E] hover:bg-[#F9F8F6] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoadingMore && (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#26231E]" />
                )}
                <span>{isLoadingMore ? "Loading..." : "View more"}</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ArticleSection;

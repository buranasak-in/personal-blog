import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Loader2, X } from "lucide-react";
import { getPostId } from "@/features/articles/utils/searchArticles";
import { useArticleSearch } from "../hooks/useArticleSearch";

export function ArticleSearchBox({
  initialPosts = [],
  className = "",
  onSearchSubmit,
  onSearchClear,
  resetSignal = 0,
}) {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const {
    query,
    results,
    isOpen,
    setIsOpen,
    isSearching,
    error,
    activeIndex,
    setActiveIndex,
    lastFetchedQueryRef,
    clearDebounceTimer,
    abortInFlightRequest,
    handleQueryChange,
    submitSearch,
    resetSearchState,
  } = useArticleSearch({
    initialPosts,
    onSearchSubmit,
    onSearchClear,
    resetSignal,
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setActiveIndex, setIsOpen]);

  const handleSelectPost = (post) => {
    const postId = getPostId(post);
    if (!postId) return;

    clearDebounceTimer();
    abortInFlightRequest();
    setIsOpen(false);
    setActiveIndex(-1);
    navigate(`/post/${postId}`);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (event.key === "ArrowDown" && isOpen && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
      return;
    }

    if (event.key === "ArrowUp" && isOpen && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (isOpen && activeIndex >= 0 && results[activeIndex]) {
        handleSelectPost(results[activeIndex]);
      } else {
        submitSearch();
      }
    }
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={() => {
            if (
              query.trim().length > 0 &&
              query.trim() === lastFetchedQueryRef.current
            ) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search articles..."
          aria-label="Search articles"
          className="w-full rounded-full border border-[#C6A87C]/45 bg-[#FAF9F7] py-2.5 pr-17 pl-4 text-xs tracking-[0.04em] text-[#141311] placeholder-[#8E867B] transition-all duration-150 focus:border-[#9A7B4F] focus:ring-1 focus:ring-[#C6A87C]/40 focus:outline-none"
        />

        {query && (
          <button
            type="button"
            onClick={() => resetSearchState({ notifyClear: true })}
            aria-label="Clear search"
            className="absolute right-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#8E867B] transition-all duration-150 hover:bg-[#EAE3D5] hover:text-[#141311] active:scale-95"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={submitSearch}
          disabled={isSearching}
          aria-label="Search"
          className="absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#141311] transition-all duration-150 hover:bg-[#141311] hover:text-[#F4F1EA] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSearching ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C6A87C]" />
          ) : (
            <Search className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {showDropdown && (
        <div
          role="listbox"
          className="absolute right-0 left-0 z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-[#C6A87C]/40 bg-[#F4F1EA] py-1.5 shadow-lg shadow-[#141311]/10"
        >
          {error ? (
            <p className="px-4 py-3 text-xs text-red-700">{error}</p>
          ) : results.length === 0 ? (
            <p className="px-4 py-3 text-xs text-[#7A756E]">
              {isSearching ? "Searching..." : "No matching articles found."}
            </p>
          ) : (
            results.map((post, index) => {
              const postId = getPostId(post);
              const isActive = index === activeIndex;

              return (
                <button
                  key={postId ?? `${post.title}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => handleSelectPost(post)}
                  className={`block w-full cursor-pointer border-b border-[#C6A87C]/20 px-4 py-2.5 text-left text-sm leading-snug transition-colors duration-150 last:border-b-0 ${
                    isActive
                      ? "bg-[#141311] text-[#F4F1EA]"
                      : "text-[#1C1A17] hover:bg-[#141311] hover:text-[#F4F1EA]"
                  }`}
                >
                  <span className="line-clamp-2 font-medium">{post.title}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default ArticleSearchBox;

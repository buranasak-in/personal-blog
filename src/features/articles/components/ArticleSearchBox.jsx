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
    <div ref={containerRef} className={`relative w-full max-w-sm ${className}`}>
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
          placeholder="Search"
          aria-label="Search articles"
          className="w-full rounded-xl border border-[#aaa49d] bg-white py-2.5 pr-17 pl-4 text-sm text-[#2c2b27] placeholder-[#8A857E] transition-all duration-150 focus:border-[#2c2b27] focus:outline-none"
        />

        {query && (
          <button
            type="button"
            onClick={() => resetSearchState({ notifyClear: true })}
            aria-label="Clear search"
            className="absolute right-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#7A756E] transition-all duration-150 hover:bg-[#f0eeeb] hover:text-[#2c2b27] active:scale-98"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={submitSearch}
          disabled={isSearching}
          aria-label="Search"
          className="absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSearching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </button>
      </div>

      {showDropdown && (
        <div
          role="listbox"
          className="absolute right-0 left-0 z-30 mt-2 max-h-80 overflow-y-auto rounded-xl border border-[#aaa49d] bg-white py-1.5 shadow-lg"
        >
          {error ? (
            <p className="px-4 py-3 text-xs text-red-600">{error}</p>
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
                  className={`block w-full cursor-pointer px-4 py-2.5 text-left text-sm leading-snug transition-all duration-150 active:scale-98 ${
                    isActive
                      ? "bg-[#f0eeeb] text-[#2c2b27]"
                      : "text-[#2c2b27] hover:bg-[#f0eeeb]"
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
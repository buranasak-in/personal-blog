import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Search, Loader2, X } from "lucide-react";
import {
  extractPostsList,
  getPostId,
  matchesArticleQuery,
} from "../../../lib/searchArticles";

const API_BASE_URL = "https://blog-post-project-api.vercel.app/posts";
const SEARCH_DEBOUNCE_MS = 300;

export function ArticleSearchBox({
  initialPosts = [],
  className = "",
  onSearchSubmit,
  onSearchClear,
  resetSignal = 0,
}) {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const debounceTimerRef = useRef(null);
  const abortControllerRef = useRef(null);
  const lastFetchedQueryRef = useRef("");
  const requestSeqRef = useRef(0);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const clearDebounceTimer = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  };

  const abortInFlightRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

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
  }, []);

  useEffect(() => {
    return () => {
      clearDebounceTimer();
      abortInFlightRequest();
    };
  }, []);

  useEffect(() => {
    if (resetSignal === 0) return;
    clearDebounceTimer();
    abortInFlightRequest();
    lastFetchedQueryRef.current = "";
    setQuery("");
    setResults([]);
    setIsOpen(false);
    setActiveIndex(-1);
    setError(null);
  }, [resetSignal]);

  const executeSearch = async (rawQuery, { force = false, submit = false } = {}) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      clearDebounceTimer();
      abortInFlightRequest();
      lastFetchedQueryRef.current = "";
      setResults([]);
      setError(null);
      setIsSearching(false);
      setIsOpen(false);
      setActiveIndex(-1);
      onSearchClear?.();
      return;
    }

    if (!force && trimmed === lastFetchedQueryRef.current) {
      if (submit) {
        setIsOpen(false);
        setActiveIndex(-1);
        onSearchSubmit?.(trimmed, results);
      } else {
        setIsOpen(true);
      }
      return;
    }

    clearDebounceTimer();
    abortInFlightRequest();

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++requestSeqRef.current;

    try {
      setIsSearching(true);
      setError(null);

      let sourcePosts = initialPosts;
      if (!Array.isArray(sourcePosts) || sourcePosts.length === 0) {
        const response = await axios.get(API_BASE_URL, {
          params: { limit: 100 },
          signal: controller.signal,
        });
        sourcePosts = extractPostsList(response.data);
      }

      if (seq !== requestSeqRef.current || controller.signal.aborted) return;

      const matched = sourcePosts.filter((post) =>
        matchesArticleQuery(post, trimmed)
      );

      lastFetchedQueryRef.current = trimmed;
      setResults(matched);
      setActiveIndex(-1);

      if (submit) {
        setIsOpen(false);
        onSearchSubmit?.(trimmed, matched);
      } else {
        setIsOpen(true);
      }
    } catch (err) {
      if (axios.isCancel(err) || seq !== requestSeqRef.current) return;
      setResults([]);
      setError("ไม่สามารถค้นหาบทความได้");
      setIsOpen(true);
    } finally {
      if (seq === requestSeqRef.current && !controller.signal.aborted) {
        setIsSearching(false);
      }
    }
  };

  const handleInputChange = (e) => {
    const nextValue = e.target.value;
    setQuery(nextValue);

    const trimmed = nextValue.trim();
    if (!trimmed) {
      executeSearch("");
      return;
    }

    clearDebounceTimer();
    debounceTimerRef.current = setTimeout(() => {
      executeSearch(nextValue);
    }, SEARCH_DEBOUNCE_MS);
  };

  const handleSubmitSearch = () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const hasCachedForSameQuery = trimmed === lastFetchedQueryRef.current;
    executeSearch(trimmed, {
      force: !hasCachedForSameQuery,
      submit: true,
    });
  };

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
        handleSubmitSearch();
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
          onChange={handleInputChange}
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
          className="w-full rounded-xl border border-[#aaa49d] bg-white py-2.5 pr-10 pl-4 text-sm text-[#2c2b27] placeholder-[#8A857E] transition-all duration-150 focus:border-[#2c2b27] focus:outline-none"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              executeSearch("");
              onSearchClear?.();
            }}
            aria-label="Clear search"
            className="absolute right-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#7A756E] transition-all duration-150 hover:bg-[#f0eeeb] hover:text-[#2c2b27] active:scale-98"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={handleSubmitSearch}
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
import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { SEARCH_DEBOUNCE_MS } from "@/features/articles/constants/articles";
import { matchesArticleQuery } from "@/features/articles/utils/searchArticles";
import { fetchPostsForSearch } from "../services/articlesApi";

export function useArticleSearch({
  initialPosts = [],
  debounceMs = SEARCH_DEBOUNCE_MS,
  onSearchSubmit,
  onSearchClear,
  resetSignal = 0,
} = {}) {
  const debounceTimerRef = useRef(null);
  const abortControllerRef = useRef(null);
  const lastFetchedQueryRef = useRef("");
  const requestSeqRef = useRef(0);
  const resultsRef = useRef([]);
  const prevResetSignalRef = useRef(resetSignal);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const clearDebounceTimer = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, []);

  const abortInFlightRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const resetSearchState = useCallback(
    ({ notifyClear = false } = {}) => {
      clearDebounceTimer();
      abortInFlightRequest();
      lastFetchedQueryRef.current = "";
      resultsRef.current = [];
      setQuery("");
      setResults([]);
      setIsOpen(false);
      setActiveIndex(-1);
      setError(null);
      setIsSearching(false);
      if (notifyClear) {
        onSearchClear?.();
      }
    },
    [abortInFlightRequest, clearDebounceTimer, onSearchClear],
  );

  const executeSearch = useCallback(
    async (rawQuery, { force = false, submit = false } = {}) => {
      const trimmed = rawQuery.trim();
      if (!trimmed) {
        resetSearchState({ notifyClear: true });
        return;
      }

      if (!force && trimmed === lastFetchedQueryRef.current) {
        if (submit) {
          setIsOpen(false);
          setActiveIndex(-1);
          onSearchSubmit?.(trimmed, resultsRef.current);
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

        const sourcePosts =
          Array.isArray(initialPosts) && initialPosts.length > 0
            ? initialPosts
            : await fetchPostsForSearch({ signal: controller.signal });

        if (seq !== requestSeqRef.current || controller.signal.aborted) return;

        const matched = sourcePosts.filter((post) =>
          matchesArticleQuery(post, trimmed),
        );

        lastFetchedQueryRef.current = trimmed;
        resultsRef.current = matched;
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
        resultsRef.current = [];
        setResults([]);
        setError("ไม่สามารถค้นหาบทความได้");
        setIsOpen(true);
      } finally {
        if (seq === requestSeqRef.current && !controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    },
    [
      abortInFlightRequest,
      clearDebounceTimer,
      initialPosts,
      onSearchSubmit,
      resetSearchState,
    ],
  );

  const handleQueryChange = useCallback(
    (nextValue) => {
      setQuery(nextValue);
      const trimmed = nextValue.trim();

      if (!trimmed) {
        resetSearchState({ notifyClear: true });
        return;
      }

      clearDebounceTimer();
      debounceTimerRef.current = setTimeout(() => {
        executeSearch(nextValue);
      }, debounceMs);
    },
    [clearDebounceTimer, debounceMs, executeSearch, resetSearchState],
  );

  const submitSearch = useCallback(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const hasCachedForSameQuery = trimmed === lastFetchedQueryRef.current;
    executeSearch(trimmed, {
      force: !hasCachedForSameQuery,
      submit: true,
    });
  }, [executeSearch, query]);

  useEffect(() => {
    if (resetSignal === prevResetSignalRef.current) return;
    prevResetSignalRef.current = resetSignal;
    if (resetSignal === 0) return;

    queueMicrotask(() => {
      resetSearchState({ notifyClear: false });
    });
  }, [resetSignal, resetSearchState]);

  useEffect(() => {
    return () => {
      clearDebounceTimer();
      abortInFlightRequest();
    };
  }, [abortInFlightRequest, clearDebounceTimer]);

  return {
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
  };
}

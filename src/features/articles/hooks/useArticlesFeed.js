import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { ARTICLES_PAGE_LIMIT } from "@/features/articles/constants/articles";
import { fetchPostsPage } from "../services/articlesApi";

export function useArticlesFeed({
  initialCategory = "Highlight",
  limit = ARTICLES_PAGE_LIMIT,
  pause = false,
} = {}) {
  const [category, setCategory] = useState(initialCategory);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (pause) return;

    const controller = new AbortController();
    const isFirstPage = page === 1;

    async function loadFeed() {
      try {
        if (isFirstPage) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        const { posts: fetchedPosts, totalPosts: total } =
          await fetchPostsPage({
            page,
            limit,
            category,
            signal: controller.signal,
          });

        setTotalPosts(total);

        if (isFirstPage) {
          setPosts(fetchedPosts);
        } else {
          setPosts((prevPosts) => {
            const existingIds = new Set(prevPosts.map((item) => item.id));
            const uniqueNewPosts = fetchedPosts.filter(
              (item) => !existingIds.has(item.id),
            );
            return [...prevPosts, ...uniqueNewPosts];
          });
        }
      } catch (err) {
        if (axios.isCancel(err) || controller.signal.aborted) return;
        setError("ไม่สามารถโหลดข้อมูลบทความได้ ลองใหม่อีกครั้ง");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    }

    loadFeed();

    return () => controller.abort();
  }, [category, page, limit, pause]);

  const selectCategory = useCallback((nextCategory) => {
    setCategory(nextCategory);
    setPage(1);
  }, []);

  const loadMorePosts = useCallback(() => {
    setPage((prevPage) => prevPage + 1);
  }, []);

  return {
    category,
    posts,
    totalPosts,
    isLoading,
    isLoadingMore,
    error,
    hasMorePosts: posts.length < totalPosts,
    selectCategory,
    loadMorePosts,
  };
}
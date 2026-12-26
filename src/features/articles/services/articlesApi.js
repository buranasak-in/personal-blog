import axios from "axios";
import {
  ARTICLES_API_URL,
  ARTICLES_PAGE_LIMIT,
  SEARCH_FETCH_LIMIT,
} from "@/features/articles/constants/articles";
import { extractPostsList } from "@/features/articles/utils/searchArticles";

export async function fetchPostsPage({
  page = 1,
  limit = ARTICLES_PAGE_LIMIT,
  category,
  signal,
}) {
  const params = { page, limit };
  if (category && category !== "Highlight") {
    params.category = category;
  }

  const { data } = await axios.get(ARTICLES_API_URL, { params, signal });
  return {
    posts: data.posts ?? [],
    totalPosts: data.totalPosts ?? 0,
  };
}

export async function fetchPostsForSearch({
  limit = SEARCH_FETCH_LIMIT,
  signal,
} = {}) {
  const { data } = await axios.get(ARTICLES_API_URL, {
    params: { limit },
    signal,
  });
  return extractPostsList(data);
}

export async function fetchPostById(postId, { signal } = {}) {
  const { data } = await axios.get(`${ARTICLES_API_URL}/${postId}`, {
    signal,
  });
  return data?.post ?? data;
}

import { ARTICLES_API_URL } from "@/features/articles/constants/articles";
import { extractPostsList } from "@/features/articles/utils/searchArticles";

export function getLikesCount(post) {
  const raw =
    post?.likesCount ??
    post?.likeCount ??
    post?.likes_count ??
    post?.totalLikes ??
    post?.likes ??
    0;

  if (Array.isArray(raw)) return raw.length;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

export async function fetchTrendingPosts(limit = 3, { signal } = {}) {
  const res = await fetch(ARTICLES_API_URL, { signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`);
  }

  const data = await res.json();
  const list = extractPostsList(data);

  return [...list]
    .sort((a, b) => getLikesCount(b) - getLikesCount(a))
    .slice(0, limit);
}

const API_BASE_URL = "https://blog-post-project-api.vercel.app";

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

export async function fetchTrendingPosts(limit = 3) {
  const res = await fetch(`${API_BASE_URL}/posts`);
  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`);
  }

  const data = await res.json();
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.posts)
      ? data.posts
      : Array.isArray(data?.data)
        ? data.data
        : [];

  return [...list]
    .sort((a, b) => getLikesCount(b) - getLikesCount(a))
    .slice(0, limit);
}
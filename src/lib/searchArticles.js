export function matchesArticleQuery(post, rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query || !post) return false;
  
    const title = String(post.title ?? "").toLowerCase();
    const description = String(post.description ?? "").toLowerCase();
    const content = String(post.content ?? "").toLowerCase();
  
    return (
      title.includes(query) ||
      description.includes(query) ||
      content.includes(query)
    );
  }
  
  export function extractPostsList(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.posts)) return payload.posts;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  }
  
  export function getPostId(post) {
    return post?.id ?? post?._id;
  }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import {
  fetchTrendingPosts,
  getLikesCount,
} from "@/features/articles/services/trendingPosts";

const CARD_HEIGHT_CLASSES = ["md:h-[500px]", "md:h-[440px]", "md:h-[380px]"];

function getTopThreeByLikes(items) {
  return [...items]
    .sort((a, b) => getLikesCount(b) - getLikesCount(a))
    .slice(0, 3);
}

export function TrendingArticlesSection({ articles }) {
  const hasProvidedArticles = Array.isArray(articles) && articles.length > 0;

  const [fetchedPosts, setFetchedPosts] = useState([]);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (hasProvidedArticles) return;

    let cancelled = false;

    fetchTrendingPosts(3)
      .then((topThree) => {
        if (!cancelled) {
          setFetchedPosts(topThree);
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        if (!cancelled) {
          setHasFetched(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [hasProvidedArticles]);

  const isLoading = !hasProvidedArticles && !hasFetched;
  const posts = hasProvidedArticles
    ? getTopThreeByLikes(articles)
    : fetchedPosts;

  if (isLoading) {
    return (
      <section className="w-full bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 border-b-2 border-[#9A7B4F]/40 pb-6">
            <div className="h-3 w-40 animate-pulse rounded bg-[#D8CEBE]" />
            <div className="mt-3 h-10 w-64 animate-pulse rounded bg-[#D8CEBE]" />
          </div>
          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`h-85 animate-pulse rounded-3xl bg-[#E3DACB] ${CARD_HEIGHT_CLASSES[i]}`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section
      id="trending"
      aria-labelledby="trending-heading"
      className="w-full scroll-mt-20 bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] px-4 pt-14 pb-10 text-[#141311] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 border-b-2 border-[#9A7B4F]/60 pb-6">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Most Liked · Curated Selection
          </p>
          <h2
            id="trending-heading"
            className="font-editorial mt-2 text-4xl font-medium tracking-tight text-[#141311] sm:text-5xl"
          >
            Trending Now
          </h2>
        </div>

        {/* 3 Cards: ขอบล่างเท่ากันด้วย items-end */}
        <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-3">
          {posts.map((post, index) => {
            const postId = post.id ?? post._id ?? post.slug;
            const likes = getLikesCount(post);
            const imageUrl =
              post.image || post.coverImage || post.thumbnail || "";
            const heightClass = CARD_HEIGHT_CLASSES[index] ?? "md:h-[380px]";

            return (
              <Link
                key={postId}
                to={`/post/${postId}`}
                className={`group relative block h-85 w-full overflow-hidden rounded-3xl border-0 bg-[#1C1A17] shadow-sm transition-all duration-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A87C] ${heightClass}`}
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#141311]/85 via-[#141311]/15 to-transparent" />

                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl bg-[#141311]/70 px-4 py-3 text-[#F4F1EA] backdrop-blur-md transition-colors duration-200 group-hover:bg-[#141311]/90">
                  <div className="min-w-0">
                    <p className="truncate font-editorial text-xl leading-tight font-medium">
                      {post.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#D6CFC4]">
                      {post.category || "Editorial Note"}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#C6A87C]/35 bg-[#1B1916]/80 px-3 py-1.5 text-xs font-medium text-[#F4F1EA] transition-colors duration-200 group-hover:bg-[#141311]">
                    <Heart className="h-3.5 w-3.5 fill-[#C6A87C] text-[#C6A87C]" />
                    <span>{likes}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

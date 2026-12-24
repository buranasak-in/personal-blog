import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { fetchTrendingPosts, getLikesCount } from "@/lib/trendingPosts";

const CARD_HEIGHT_CLASSES = ["md:h-[430px]", "md:h-[380px]", "md:h-[330px]"];

export function TrendingArticlesSection({ articles }) {
  const [posts, setPosts] = useState(Array.isArray(articles) ? articles : []);
  const [loading, setLoading] = useState(!articles?.length);

  useEffect(() => {
    if (Array.isArray(articles) && articles.length > 0) {
      const topThree = [...articles]
        .sort((a, b) => getLikesCount(b) - getLikesCount(a))
        .slice(0, 3);
      setPosts(topThree);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchTrendingPosts(3)
      .then((topThree) => {
        if (!cancelled) setPosts(topThree);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [articles]);

  if (loading) {
    return (
      <section className="w-full bg-[#FAF9F7] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-85 animate-pulse rounded-3xl bg-[#EAE5DC] ${CARD_HEIGHT_CLASSES[i]}`}
            />
          ))}
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section
      id="trending"
      aria-labelledby="trending-heading"
      className="w-full scroll-mt-20 bg-[#FAF9F7] px-4 py-16 text-[#141311] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header (ไม่มีปุ่ม All Articles แล้ว) */}
        <div className="mb-10 border-b border-[#E5E1D8] pb-6">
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
                className={`group relative block h-85 w-full overflow-hidden rounded-3xl border border-[#E5E1D8] bg-[#1C1A17] shadow-sm transition-colors duration-200 hover:border-[#C6A87C] ${heightClass}`}
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#141311]/80 via-transparent to-transparent" />

                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl border border-[#F4F1EA]/20 bg-[#141311]/65 px-4 py-3 text-[#F4F1EA] backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="truncate font-editorial text-xl leading-tight font-medium">
                      {post.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#D6CFC4]">
                      {post.category || "Editorial Note"}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#F4F1EA]/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F4F1EA]">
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

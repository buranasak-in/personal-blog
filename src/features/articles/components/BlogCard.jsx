import { Link } from "react-router-dom";
import { DEFAULT_AUTHOR_AVATAR } from "@/features/articles/constants/articles";
import { formatArticleDate } from "@/lib/formatDate";

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
  avatar,
}) {
  const avatarSrc = avatar || DEFAULT_AUTHOR_AVATAR;

  return (
    <Link to={`/post/${id}`} className="group block h-full">
      <article className="flex h-full cursor-pointer flex-col rounded-2xl border border-[#C6A87C]/50 bg-white! p-4 text-[#141311] shadow-[0_14px_36px_rgba(20,19,17,0.06)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#9A7B4F] group-hover:shadow-[0_18px_45px_rgba(20,19,17,0.10)] sm:p-5">
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-[#C6A87C]/30 bg-[#FAF9F7]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mt-4">
            <span className="inline-block rounded-full border border-[#C6A87C]/55 bg-[#FAF9F7] px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#8F7247] uppercase">
              {category}
            </span>
          </div>

          <h3 className="font-editorial mt-2.5 line-clamp-2 min-h-15 text-2xl leading-[1.2] font-medium text-[#141311] transition-colors duration-200 group-hover:text-[#b48036]">
            {title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#57534E]">
            {description}
          </p>

          <div className="mt-auto flex min-w-0 items-center gap-2.5 border-t border-[#EAE4D7] pt-4 text-xs text-[#6E6A63]">
            <img
              src={avatarSrc}
              alt={author || "Author"}
              loading="lazy"
              className="block h-6 w-6 shrink-0 rounded-full border border-[#C6A87C]/45 object-cover object-top"
            />
            <span className="min-w-0 truncate font-medium text-[#141311]">
              {author}
            </span>
            <span className="shrink-0 text-[#9A7B4F]">·</span>
            <span className="shrink-0">{formatArticleDate(date)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default BlogCard;

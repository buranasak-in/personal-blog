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
      <article className="flex h-full cursor-pointer flex-col border-b border-[#E5E1D8] pb-6 transition-colors duration-200 group-hover:border-[#C6A87C]/70">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#ECE7DE]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mt-4">
            <span className="inline-block rounded-full border border-[#C6A87C]/45 bg-[#F4F1EA] px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#8F7247] uppercase">
              {category}
            </span>
          </div>

          <h3 className="font-editorial mt-2.5 line-clamp-2 min-h-[3.75rem] text-2xl leading-[1.2] font-medium text-[#141311] transition-colors duration-200 group-hover:text-[#9A7B4F]">
            {title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E6A63]">
            {description}
          </p>

          <div className="mt-auto flex items-center gap-2.5 border-t border-[#ECE8E0] pt-4 text-xs text-[#7A756E]">
            <img
              src={avatarSrc}
              alt={author || "Author"}
              loading="lazy"
              className="h-6 w-6 rounded-full border border-[#C6A87C]/35 object-cover object-top"
            />
            <span className="font-medium text-[#1C1A17]">{author}</span>
            <span className="text-[#C6A87C]">·</span>
            <span>{formatArticleDate(date)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default BlogCard;

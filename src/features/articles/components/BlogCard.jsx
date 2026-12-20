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
      <article className="flex h-full cursor-pointer flex-col">
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#E5E3DF]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mt-4">
            <span className="inline-block rounded-full bg-[#D7F2E3] px-3 py-1 text-xs font-medium text-[#1F7A52]">
              {category}
            </span>
          </div>

          <h3 className="mt-2.5 line-clamp-2 min-h-[3.1rem] text-lg font-bold leading-snug text-[#26231E] transition-colors group-hover:text-[#43403B]">
            {title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E6A63]">
            {description}
          </p>

          <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-[#7A756E]">
            <img
              src={avatarSrc}
              alt={author || "Author"}
              loading="lazy"
              className="h-6 w-6 rounded-full object-cover object-top"
            />
            <span className="font-medium text-[#43403B]">{author}</span>
            <span>|</span>
            <span>{formatArticleDate(date)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default BlogCard;

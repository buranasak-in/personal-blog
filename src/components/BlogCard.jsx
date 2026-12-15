import { formatArticleDate } from "../lib/formatDate";

export function BlogCard({
  image,
  category,
  title,
  description,
  author,
  date,
}) {
  return (
    <article className="group flex cursor-pointer flex-col">
      {/* รูปภาพปก */}
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#E5E3DF]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
        />
      </div>

      {/* ป้ายหมวดหมู่ */}
      <div className="mt-4">
        <span className="inline-block rounded-full bg-[#D7F2E3] px-3 py-1 text-xs font-medium text-[#1F7A52]">
          {category}
        </span>
      </div>

      {/* หัวข้อบทความ / ผลงาน */}
      <h3 className="mt-2.5 line-clamp-2 text-lg font-bold leading-snug text-[#26231E] transition-colors group-hover:text-[#43403B]">
        {title}
      </h3>

      {/* เนื้อหาย่อ (จำกัด 2 บรรทัด) */}
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E6A63]">
        {description}
      </p>

      {/* ผู้เขียนและวันที่ */}
      <div className="mt-4 flex items-center gap-2 text-xs text-[#7A756E]">
        <span>{author}</span>
        <span>|</span>
        <span>{formatArticleDate(date)}</span>
      </div>
    </article>
  );
}

export default BlogCard;

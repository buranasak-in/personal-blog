import { Link } from "react-router-dom";
import { formatArticleDate } from "../../../lib/formatDate";


const DEFAULT_AVATAR =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoh3gTvN9fK1F5oxk-cMol0lM7AsJ6TBIISbWjq0DH3OE3ugTEyuMXb0&s=10";

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
  avatar = DEFAULT_AVATAR,
}) {
  return (
    <Link to={`/post/${id}`} className="group block h-full">
      <article className="flex h-full cursor-pointer flex-col">
        {/* 1. รูปภาพปกขนาดคงที่ */}
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#E5E3DF]">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
        </div>

        {/* กล่องเนื้อหาด้านล่าง ยืดเต็มความสูงที่เหลือ */}
        <div className="flex flex-1 flex-col">
          {/* 2. ป้ายหมวดหมู่ */}
          <div className="mt-4">
            <span className="inline-block rounded-full bg-[#D7F2E3] px-3 py-1 text-xs font-medium text-[#1F7A52]">
              {category}
            </span>
          </div>

          {/* 3. หัวข้อบทความ (จองความสูง 2 บรรทัดให้เท่ากัน) */}
          <h3 className="mt-2.5 line-clamp-2 min-h-[3.1rem] text-lg font-bold leading-snug text-[#26231E] transition-colors group-hover:text-[#43403B]">
            {title}
          </h3>

          {/* 4. เนื้อหาย่อ (จำกัด 2 บรรทัด) */}
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6E6A63]">
            {description}
          </p>

          {/* 5. รูปโปรไฟล์ ผู้เขียน และวันที่ */}
          <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-[#7A756E]">
            <img
              src={avatar}
              alt={author}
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

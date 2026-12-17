import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { formatArticleDate } from "../lib/formatDate";

const API_BASE_URL = "https://blog-post-project-api.vercel.app/posts";
const DEFAULT_AVATAR =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoh3gTvN9fK1F5oxk-cMol0lM7AsJ6TBIISbWjq0DH3OE3ugTEyuMXb0&s=10";

export function ViewPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPostDetail() {
      try {
        setIsLoading(true);
        setError(null);
        setPost(null);

        const response = await axios.get(`${API_BASE_URL}/${postId}`, {
          signal: controller.signal,
        });

        const postData = response.data?.post ?? response.data;
        setPost(postData);
      } catch (err) {
        if (axios.isCancel(err)) return;
        setError("ไม่สามารถโหลดรายละเอียดบทความได้");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchPostDetail();
    return () => controller.abort();
  }, [postId]);

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2.5 px-4 py-24 text-xs font-medium text-[#7A756E]">
        <span className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-[#D8D5D0] border-t-[#7A756E]" />
        <span>Loading article...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="text-sm text-red-600">{error}</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg border border-[#aaa49d] bg-white px-4 py-2 text-xs font-medium text-[#26231E]"
        >
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="text-sm text-[#7A756E]">ไม่พบบทความที่ต้องการ</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg border border-[#aaa49d] bg-white px-4 py-2 text-xs font-medium text-[#26231E]"
        >
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8">
      {/* รูปภาพปกด้านบน */}
      <div className="aspect-21/9 w-full overflow-hidden rounded-2xl bg-[#E5E3DF]">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* คอลัมน์เนื้อหาบทความ (ซ้าย) + กล่องผู้เขียน (ขวา) */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
        <article>
          {/* หมวดหมู่ และ วันที่ */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block rounded-full bg-[#D7F2E3] px-3 py-1 text-xs font-medium text-[#1F7A52]">
              {post.category}
            </span>
            <span className="text-xs text-[#7A756E]">
              {formatArticleDate(post.date)}
            </span>
          </div>

          {/* ชื่อเรื่อง และ คำโปรย */}
          <h1 className="mt-4 text-2xl font-bold leading-tight text-[#26231E] sm:text-3xl">
            {post.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6E6A63]">
            {post.description}
          </p>

          {/* เนื้อหา Markdown */}
          <div className="markdown mt-6">
            <ReactMarkdown>{post.content || ""}</ReactMarkdown>
          </div>
        </article>

        {/* การ์ดข้อมูลผู้เขียนด้านข้าง */}
        <aside className="rounded-2xl bg-[#EFEEEC] p-6">
          <div className="flex items-center gap-3.5">
            <img
              src={post.avatar || DEFAULT_AVATAR}
              alt={post.author}
              className="h-12 w-12 rounded-full object-cover object-top"
            />
            <div>
              <p className="text-xs text-[#7A756E]">Author</p>
              <h2 className="text-base font-bold text-[#26231E]">
                {post.author}
              </h2>
            </div>
          </div>

          <hr className="my-4 border-[#DCD9D4]" />

          <p className="text-xs leading-relaxed text-[#6E6A63]">
            I am a pet enthusiast and freelance writer who specializes in animal
            behavior and care. With a deep love for cats, I enjoy sharing
            insights on feline companionship and wellness.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-[#6E6A63]">
            When I’m not writing, I spend time volunteering at my local animal
            shelter, helping cats find loving homes.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default ViewPostPage;
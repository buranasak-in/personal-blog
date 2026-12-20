import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { SmilePlus, Copy, Check, X } from "lucide-react";
import { formatArticleDate } from "../lib/formatDate";
import { AuthRequiredDialog } from "../components/common/AuthRequiredDialog";
import { toast } from "sonner";

const API_BASE_URL = "https://blog-post-project-api.vercel.app/posts";
const DEFAULT_AVATAR =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoh3gTvN9fK1F5oxk-cMol0lM7AsJ6TBIISbWjq0DH3OE3ugTEyuMXb0&s=10";
const COPY_TOAST_ID = "copy-article-link-toast";
const COPY_RESET_MS = 1800;

export function ViewPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // สมมติสถานะว่ายังไม่ได้เข้าสู่ระบบตาม requirement
  const isLoggedIn = false;
  const copyTimeoutRef = useRef(null);

  const [commentText, setCommentText] = useState("");
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleLikeClick = () => {
    if (!isLoggedIn) {
      setIsAuthDialogOpen(true);
      return;
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setIsAuthDialogOpen(true);
      return;
    }
  };

  const handleCopyLink = async () => {
    const url = window.location.href;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      // รีเซ็ตตัวนับของปุ่ม Copied ให้เริ่มนับ 1800ms ใหม่ทุกครั้งที่กด
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      setCopied(true);
      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, COPY_RESET_MS);

      // ใช้ id เดิมเพื่อให้ไม่ซ้อน และรีเซ็ตอายุของ toast รอบใหม่
      toast.dismiss(COPY_TOAST_ID);
      toast.custom(
        (t) => (
          <div className="flex w-90 max-w-[calc(100vw-2rem)] items-start justify-between gap-3 rounded-xl bg-[#5BBF63] px-5 py-4 text-white shadow-lg">
            <div>
              <p className="text-base font-bold leading-snug">Copied!</p>
              <p className="mt-0.5 text-sm leading-snug text-white/95">
                This article has been copied to your clipboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(t)}
              aria-label="Close notification"
              className="cursor-pointer rounded-md p-0.5 text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        ),
        { id: COPY_TOAST_ID, duration: 3000 },
      );
    } catch {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = null;
      }
      setCopied(false);
      toast.error("ไม่สามารถคัดลอกลิงก์ได้");
    }
  };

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

  const likesCount = post.likes ?? post.likeCount ?? 0;
  const shareUrl = encodeURIComponent(window.location.href);

  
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

          {/* แถบ Like & Share */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EFEEEC] px-4 py-3.5 sm:px-5">
            <button
              type="button"
              onClick={handleLikeClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#aaa49d] bg-white px-5 py-2.5 text-sm font-medium text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
            >
              <SmilePlus className="h-4 w-4 text-[#2c2b27]" />
              <span>{likesCount}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#aaa49d] bg-white px-5 py-2.5 text-sm font-medium text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#1F7A52]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#2c2b27]" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/share.php?u=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#aaa49d] bg-white text-sm font-bold text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
              >
                f
              </a>

              {/* LinkedIn */}
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#aaa49d] bg-white text-xs font-bold text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
              >
                in
              </a>

              {/* Twitter / X */}
              <a
                href={`https://www.twitter.com/share?&url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#aaa49d] bg-white text-sm font-bold text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* ฟอร์ม Comment */}
          <section className="mt-8">
            <h2 className="text-base font-bold text-[#26231E]">Comment</h2>

            <form onSubmit={handleCommentSubmit} className="mt-3">
              <textarea
                rows={4}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="What are your thoughts?"
                className="w-full rounded-xl border border-[#D4D1CC] bg-white p-4 text-sm text-[#26231E] placeholder-[#8A857E] focus:border-[#2c2b27] focus:outline-none"
              />

              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#2c2b27] px-7 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]"
                >
                  Send
                </button>
              </div>
            </form>
          </section>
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

      <AuthRequiredDialog
        isOpen={isAuthDialogOpen}
        onClose={() => setIsAuthDialogOpen(false)}
      />
    </main>
  );
}

export default ViewPostPage;

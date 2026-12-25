import { useEffect, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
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

const PAGE_BG_CLASS =
  "bg-linear-to-b from-[#FAF9F7] via-[#F6F3EE] to-white text-[#141311]";

export function ViewPostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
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

  const handleAuthNavigate = (path) => {
    setIsAuthDialogOpen(false);
    navigate(path);
  };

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

      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      setCopied(true);
      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, COPY_RESET_MS);

      toast.dismiss(COPY_TOAST_ID);
      toast.custom(
        (t) => (
          <div className="flex w-90 max-w-[calc(100vw-2rem)] items-start justify-between gap-3 rounded-xl border border-[#C6A87C]/50 bg-[#141311] px-5 py-4 text-[#F4F1EA] shadow-xl">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#C6A87C] uppercase">
                Copied!
              </p>
              <p className="mt-0.5 text-sm leading-snug text-[#F4F1EA]/90">
                This article has been copied to your clipboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(t)}
              aria-label="Close notification"
              className="cursor-pointer rounded-md p-0.5 text-[#B8B1A6] transition-colors hover:bg-white/10 hover:text-[#F4F1EA]"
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
      <div
        className={`flex min-h-[calc(100vh-14rem)] flex-col items-center justify-center gap-3 px-4 py-24 text-xs font-medium tracking-[0.14em] text-[#6E6A63] uppercase ${PAGE_BG_CLASS}`}
      >
        <span className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-[#C6A87C]/40 border-t-[#141311]" />
        <span>Loading article...</span>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div
        className={`flex min-h-[calc(100vh-14rem)] items-center justify-center px-4 py-20 text-center ${PAGE_BG_CLASS}`}
      >
        <div className="w-full max-w-md rounded-2xl border border-[#C6A87C]/50 bg-white! px-6 py-10 shadow-[0_20px_50px_rgba(20,19,17,0.08)]">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Notice
          </p>
          <p className="mt-2 text-sm text-[#141311]">
            {error || "ไม่พบบทความที่ต้องการ"}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-full border border-[#C6A87C]/50 bg-[#141311] px-7 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
          >
            กลับหน้าหลัก
          </Link>
        </div>
      </div>
    );
  }

  const likesCount = post.likes ?? post.likeCount ?? 0;
  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <main className={`min-h-[calc(100vh-14rem)] w-full ${PAGE_BG_CLASS}`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        {/* รูปภาพปกด้านบน */}
        <div className="aspect-21/9 w-full overflow-hidden rounded-2xl border border-[#C6A87C]/45 bg-white shadow-[0_20px_50px_rgba(20,19,17,0.08)]">
          <img
            src={post.image}
            alt={post.title}
            className="block h-full w-full object-cover"
          />
        </div>

        {/* คอลัมน์เนื้อหาบทความ (ซ้าย) + กล่องผู้เขียน (ขวา) */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
          <article className="rounded-2xl border border-[#C6A87C]/50 bg-white! p-6 shadow-[0_20px_50px_rgba(20,19,17,0.06)] sm:p-10">
            {/* หมวดหมู่ และ วันที่ */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block rounded-full border border-[#C6A87C]/55 bg-[#FAF9F7] px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[#8F7247] uppercase">
                {post.category}
              </span>
              <span className="text-xs text-[#6E6A63]">
                {formatArticleDate(post.date)}
              </span>
            </div>

            {/* ชื่อเรื่อง และ คำโปรย */}
            <h1 className="font-editorial mt-4 text-3xl leading-tight font-medium tracking-tight text-[#141311] sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              {post.description}
            </p>

            {/* เนื้อหา Markdown */}
            <div className="markdown mt-7 border-t border-[#EAE4D7] pt-7">
              <ReactMarkdown>{post.content || ""}</ReactMarkdown>
            </div>

            {/* แถบ Like & Share */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C6A87C]/55 bg-[#f5eee1] px-4 py-3.5 sm:px-5">
              <button
                type="button"
                onClick={handleLikeClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#9A7B4F]/75 bg-white! px-5 py-2.5 text-sm font-medium text-[#141311] shadow-[0_2px_8px_rgba(20,19,17,0.06)] transition-all duration-150 hover:border-[#5C4326] hover:bg-[#FAF9F7]! active:scale-98"
              >
                <SmilePlus className="h-4 w-4 text-[#8F7247]" />
                <span>{likesCount}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#9A7B4F]/75 bg-white! px-5 py-2.5 text-sm font-medium text-[#141311] shadow-[0_2px_8px_rgba(20,19,17,0.06)] transition-all duration-150 hover:border-[#5C4326] hover:bg-[#FAF9F7]! active:scale-98"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#1F7A52]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#8F7247]" />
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#141311]! text-sm font-bold text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#3A352E]! active:scale-98"
                >
                  f
                </a>

                {/* LinkedIn */}
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#141311]! text-xs font-bold text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#3A352E]! active:scale-98"
                >
                  in
                </a>

                {/* Twitter / X */}
                <a
                  href={`https://www.twitter.com/share?&url=${shareUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Twitter"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#141311]! text-sm font-bold text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#3A352E]! active:scale-98"
                >
                  𝕏
                </a>
              </div>
            </div>

            {/* ฟอร์ม Comment */}
            <section className="mt-8 border-t border-[#EAE4D7] pt-8">
              <h2 className="text-xs font-medium tracking-[0.14em] text-[#6E6A63] uppercase">
                Comment
              </h2>

              <form onSubmit={handleCommentSubmit} className="mt-3">
                <textarea
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="What are your thoughts?"
                  className="w-full rounded-xl border border-[#C6A87C]/45 bg-[#FAF9F7] p-4 text-sm text-[#141311] placeholder-[#8E8981] transition-colors focus:border-[#5C4326] focus:bg-white focus:ring-2 focus:ring-[#C6A87C]/30 focus:outline-none"
                />

                <div className="mt-3 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
                  >
                    Send
                  </button>
                </div>
              </form>
            </section>
          </article>

          {/* การ์ดข้อมูลผู้เขียนด้านข้าง */}
          <aside className="rounded-2xl border border-[#C6A87C]/50 bg-white! p-6 shadow-[0_20px_50px_rgba(20,19,17,0.06)]">
            <div className="flex items-center gap-3.5">
              <img
                src={post.avatar || DEFAULT_AVATAR}
                alt={post.author}
                className="h-12 w-12 rounded-full border border-[#C6A87C]/50 object-cover object-top ring-2 ring-[#C6A87C]/20"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#8F7247] uppercase">
                  Author
                </p>
                <h2 className="font-editorial text-lg font-medium text-[#141311]">
                  {post.author}
                </h2>
              </div>
            </div>

            <hr className="my-4 border-[#EAE4D7]" />

            <p className="text-xs leading-relaxed text-[#57534E]">
              I am a pet enthusiast and freelance writer who specializes in
              animal behavior and care. With a deep love for cats, I enjoy
              sharing insights on feline companionship and wellness.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
              When I’m not writing, I spend time volunteering at my local animal
              shelter, helping cats find loving homes.
            </p>
          </aside>
        </div>

        <AuthRequiredDialog
          isOpen={isAuthDialogOpen}
          onClose={() => setIsAuthDialogOpen(false)}
          onCreateAccountClick={() => handleAuthNavigate("/signup")}
          onLoginClick={() => handleAuthNavigate("/login")}
        />
      </div>
    </main>
  );
}

export default ViewPostPage;

import { useEffect, useRef, useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { validateAvatarFile } from "@/features/member/utils/memberValidation";

const INTRO_MAX_LENGTH = 120;

export function ArticleForm({
  mode = "create", // "create" | "edit"
  initialValues,
  categories = [],
  defaultAuthor = "Admin",
  onSubmitArticle, // (payload, targetStatus) => void
  onDeleteArticle, // () => void (ใช้ในโหมด edit)
}) {
  const fileInputRef = useRef(null);

  const [thumbnailUrl, setThumbnailUrl] = useState(
    initialValues?.thumbnailUrl || "",
  );
  const [category, setCategory] = useState(initialValues?.category || "");
  const [title, setTitle] = useState(initialValues?.title || "");
  const [introduction, setIntroduction] = useState(
    initialValues?.introduction || "",
  );
  const [content, setContent] = useState(initialValues?.content || "");
  const [imageError, setImageError] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setThumbnailUrl(initialValues?.thumbnailUrl || "");
    setCategory(initialValues?.category || "");
    setTitle(initialValues?.title || "");
    setIntroduction(initialValues?.introduction || "");
    setContent(initialValues?.content || "");
    setImageError("");
    setFormError("");
  }, [initialValues]);

  const authorName = initialValues?.author || defaultAuthor;

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // reuse ตัวตรวจไฟล์รูปที่มีอยู่ ถ้าขนาดไฟล์ใหญ่เกินไปอาจปรับ limit ใน memberValidation ทีหลัง
    const err = validateAvatarFile(file);
    if (err) {
      setImageError(err);
      e.target.value = "";
      return;
    }

    setImageError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setThumbnailUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveWithStatus = (targetStatus) => {
    if (!title.trim() || !category || !content.trim()) {
      setFormError("Please fill in Category, Title, and Content.");
      return;
    }

    setFormError("");
    onSubmitArticle?.(
      {
        thumbnailUrl,
        category,
        author: authorName,
        title: title.trim(),
        introduction: introduction.slice(0, INTRO_MAX_LENGTH).trim(),
        content: content.trim(),
      },
      targetStatus,
    );
  };

  const primaryLabel = mode === "edit" ? "Save" : "Save and publish";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSaveWithStatus(
          mode === "edit" ? initialValues?.status || "published" : "published",
        );
      }}
      className="mx-auto max-w-4xl px-6 py-8 sm:px-10"
    >
      {/* Top Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE7E1] pb-5">
        <h1 className="text-2xl font-semibold text-[#26231E]">
          {mode === "edit" ? "Edit article" : "Create article"}
        </h1>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleSaveWithStatus("draft")}
            className="cursor-pointer rounded-full border border-[#C8C3BC] bg-white px-6 py-2.5 text-sm font-medium text-[#26231E] transition hover:bg-[#F5F3EF] active:scale-98"
          >
            Save as draft
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-[#26231E] px-7 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {formError && (
        <div className="mb-6 rounded-lg border border-[#FDA29B] bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]">
          {formError}
        </div>
      )}

      <div className="max-w-3xl space-y-6">
        {/* Thumbnail */}
        <div className="space-y-2">
          <p className="text-sm text-[#7A756E]">Thumbnail image</p>
          <div className="flex flex-wrap items-end gap-5">
            <div className="flex h-48 w-full max-w-80 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D8D5D0] bg-[#F4F2EE]">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt="Thumbnail preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImageIcon className="h-10 w-10 text-[#A6A199]" />
              )}
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-full border border-[#C8C3BC] bg-white px-6 py-2.5 text-sm font-medium text-[#26231E] transition hover:bg-[#F5F3EF] active:scale-98"
              >
                Upload thumbnail image
              </button>
              {imageError && (
                <p className="mt-2 text-xs text-[#E15566]">{imageError}</p>
              )}
            </div>
          </div> 
        </div>

        {/* Category */}
        <div className="max-w-md space-y-1.5">
          <label
            htmlFor="article-category"
            className="block text-sm text-[#7A756E]"
          >
            Category
          </label>
          <select
            id="article-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (formError) setFormError("");
            }}
            className="h-11 w-full rounded-lg border border-[#D8D5D0] bg-white px-3.5 text-sm text-[#26231E] focus:border-[#26231E] focus:outline-none"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Author name (read-only) */}
        <div className="max-w-md space-y-1.5">
          <label className="block text-sm text-[#7A756E]">Author name</label>
          <Input
            value={authorName}
            disabled
            className="h-11 rounded-lg border-[#E5E2DF] bg-[#F6F5F2] text-[#A6A199]"
          />
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label className="block text-sm text-[#7A756E]">Title</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Article title"
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
        </div>

        {/* Introduction */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-sm text-[#7A756E]">
              Introduction (max {INTRO_MAX_LENGTH} letters)
            </label>
            <span className="text-xs text-[#8E8981]">
              {introduction.length}/{INTRO_MAX_LENGTH}
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={INTRO_MAX_LENGTH}
            value={introduction}
            onChange={(e) => setIntroduction(e.target.value)}
            placeholder="Introduction"
            className="w-full rounded-lg border border-[#D8D5D0] bg-white p-3.5 text-sm text-[#26231E] focus:border-[#26231E] focus:outline-none"
          />
        </div>

        {/* Content */}
        <div className="space-y-1.5">
          <label className="block text-sm text-[#7A756E]">Content</label>
          <textarea
            rows={14}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            className="w-full rounded-lg border border-[#D8D5D0] bg-white p-3.5 text-sm text-[#26231E] focus:border-[#26231E] focus:outline-none"
          />
        </div>

        {/* Delete (Edit mode) */}
        {mode === "edit" && onDeleteArticle && (
          <div className="pt-2">
            <button
              type="button"
              onClick={onDeleteArticle}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#26231E] underline-offset-4 transition hover:underline active:scale-98"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete article</span>
            </button>
          </div>
        )}
      </div>
    </form>
  );
}

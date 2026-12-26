import { useRef, useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { validateAvatarFile } from "@/features/member/utils/memberValidation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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

  const authorName = initialValues?.author || defaultAuthor;

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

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

  const primaryLabel = "Save and publish";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSaveWithStatus("published");
      }}
      className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10"
    >
      {/* Top Bar */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#C6A87C]/35 pb-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Studio
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
            {mode === "edit" ? "Edit article" : "Create article"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleSaveWithStatus("draft")}
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
          >
            Save as draft
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-7 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {formError && (
        <div className="mb-6 rounded-xl border border-[#E15566]/40 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]">
          {formError}
        </div>
      )}

      <div className="max-w-3xl space-y-6 rounded-2xl border border-[#C6A87C]/45 bg-white p-6 shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-8">
        {/* Thumbnail */}
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase">
            Thumbnail image
          </p>
          <div className="flex flex-wrap items-end gap-5">
            <div className="flex h-48 w-full max-w-80 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#C6A87C]/55 bg-[#FAF9F7]">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt="Thumbnail preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImageIcon className="h-10 w-10 text-[#9A7B4F]/70" />
              )}
            </div>

            <div className="space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
                >
                  Upload thumbnail image
                </button>
                {thumbnailUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setThumbnailUrl("");
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="cursor-pointer rounded-full px-3 py-2 text-xs text-[#6E6A63] underline decoration-[#C6A87C]/60 underline-offset-4 transition hover:text-[#141311]"
                  >
                    Remove
                  </button>
                )}
              </div>
              {imageError && (
                <p className="text-xs text-[#E15566]">{imageError}</p>
              )}
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="max-w-md space-y-1.5">
          <label
            htmlFor="article-category"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Category
          </label>
          <Select
            value={category || undefined}
            onValueChange={(nextCategory) => {
              setCategory(nextCategory);
              if (formError) setFormError("");
            }}
          >
            <SelectTrigger
              id="article-category"
              aria-label="Category"
              className="h-11 w-full cursor-pointer rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] px-3.5 text-sm text-[#141311] transition focus:border-[#9A7B4F] focus:ring-2 focus:ring-[#C6A87C]/30 data-[state=open]:border-[#9A7B4F] data-[state=open]:bg-white"
            >
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent className="min-w-(--radix-select-trigger-width) rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] p-1.5 text-[#141311] shadow-[0_14px_36px_rgba(20,19,17,0.12)]">
              {categories.map((item) => (
                <SelectItem
                  key={item}
                  value={item}
                  className="min-h-10 cursor-pointer rounded-lg px-3.5 py-2 text-sm text-[#141311] data-highlighted:bg-[#141311]! data-highlighted:text-[#F4F1EA]! data-highlighted:**:text-[#F4F1EA]! data-[state=checked]:bg-[#141311] data-[state=checked]:font-medium data-[state=checked]:text-[#F4F1EA]"
                >
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Author name (read-only) */}
        <div className="max-w-md space-y-1.5">
          <label
            htmlFor="article-author"
            className="block text-xs font-medium tracking-[0.12em] text-[#8F8A82] uppercase"
          >
            Author name
          </label>
          <Input
            id="article-author"
            value={authorName}
            disabled
            className="h-11 cursor-not-allowed rounded-xl border-[#C6A87C]/25 bg-[#EFECE6]/70 px-3.5 text-sm text-[#8F8A82]"
          />
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label
            htmlFor="article-title"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Title
          </label>
          <Input
            id="article-title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (formError) setFormError("");
            }}
            placeholder="Article title"
            className="h-11 rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] px-3.5 text-sm text-[#141311] transition focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
          />
        </div>

        {/* Introduction */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="article-intro"
              className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
            >
              Introduction (max {INTRO_MAX_LENGTH} letters)
            </label>
            <span className="text-xs text-[#8F7247]">
              {introduction.length}/{INTRO_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="article-intro"
            rows={3}
            maxLength={INTRO_MAX_LENGTH}
            value={introduction}
            onChange={(e) => setIntroduction(e.target.value)}
            placeholder="Introduction"
            className="w-full rounded-xl border border-[#C6A87C]/45 bg-[#FAF9F7] p-3.5 text-sm text-[#141311] transition focus:border-[#9A7B4F] focus:ring-2 focus:ring-[#C6A87C]/30 focus:outline-none"
          />
        </div>

        {/* Content */}
        <div className="space-y-1.5">
          <label
            htmlFor="article-content"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Content
          </label>
          <textarea
            id="article-content"
            rows={14}
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (formError) setFormError("");
            }}
            placeholder="Content"
            className="w-full rounded-xl border border-[#C6A87C]/45 bg-[#FAF9F7] p-3.5 text-sm text-[#141311] transition focus:border-[#9A7B4F] focus:ring-2 focus:ring-[#C6A87C]/30 focus:outline-none"
          />
        </div>

        {/* Delete (Edit mode) */}
        {mode === "edit" && onDeleteArticle && (
          <div className="border-t border-[#C6A87C]/30 pt-4">
            <button
              type="button"
              onClick={onDeleteArticle}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B42318]/45 bg-white px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#B42318] uppercase transition-all hover:border-[#B42318] hover:bg-[#FEF3F2] active:scale-98"
            >
              <Trash2 className="h-4 w-4 text-[#B42318]" />
              <span>Delete article</span>
            </button>
          </div>
        )}
      </div>
    </form>
  );
}

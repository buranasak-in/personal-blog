import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import { showAppToast } from "@/lib/appToast";
import { useAdminContent } from "@/context/useAdminContent";
import { ArticleForm } from "@/features/admin/components/ArticleForm";
import { useDialogLock } from "@/hooks/useDialogLock";

export default function AdminEditArticlePage() {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const { articles, categories, updateArticle, deleteArticle } =
    useAdminContent();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const article = articles.find(
    (item) => String(item.id) === String(articleId),
  );

  useDialogLock(
    isDeleteModalOpen,
    () => {
      if (!isDeleting) setIsDeleteModalOpen(false);
    },
    { disabled: isDeleting },
  );

  if (!article) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-10">
        <div className="rounded-2xl border border-[#C6A87C]/50 bg-white p-8 text-center shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-10">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Workspace
          </p>
          <h1 className="font-editorial mt-1.5 text-2xl font-medium text-[#141311]">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-[#6E6A63]">
            The article you are trying to edit does not exist or was deleted.
          </p>
          <Link
            to="/admin/articles"
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6A87C]/50 bg-[#141311] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
          >
            <ArrowLeft className="h-4 w-4 text-[#C6A87C]" />
            <span>Back to Article management</span>
          </Link>
        </div>
      </section>
    );
  }

  const handleSave = (payload, targetStatus) => {
    if (isDeleting) return;
    setIsDeleting(true);

    const updatedArticle = {
      ...article,
      ...payload,
      status: targetStatus,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    updateArticle(updatedArticle);

    if (targetStatus === "draft") {
      showAppToast({
        id: "admin-article-toast",
        variant: "success",
        title: "Article saved as draft",
        description: "You can publish article later",
      });
    } else {
      showAppToast({
        id: "admin-article-toast",
        variant: "success",
        title: "Article published",
        description: "Your changes have been saved",
      });
    }

    navigate("/admin/articles", { replace: true });
  };

  const handleRequestDelete = () => {
    if (isDeleting) return;
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (isDeleting) return;
    setIsDeleting(true);

    setIsDeleteModalOpen(false);
    deleteArticle(article.id);
    showAppToast({
      id: "admin-article-toast",
      variant: "success",
      title: "Article deleted",
    });
    navigate("/admin/articles", { replace: true });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-10 sm:py-10">
      <div className="rounded-2xl border border-[#C6A87C]/45 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <ArticleForm
          key={`edit-${article.id}`}
          mode="edit"
          initialValues={article}
          categories={categories}
          defaultAuthor={article.author || "Admin"}
          onSubmitArticle={handleSave}
          onDeleteArticle={handleRequestDelete}
        />
      </div>

      {isDeleteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-article-dialog-title"
          onClick={() => {
            if (!isDeleting) setIsDeleteModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#C6A87C]/40 bg-[#F4F1EA] px-7 py-8 text-center shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
          >
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => setIsDeleteModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6E6A63] transition hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98 disabled:pointer-events-none disabled:opacity-50"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
              Confirm Removal
            </p>
            <h2
              id="delete-article-dialog-title"
              className="font-editorial mt-1.5 text-2xl font-medium text-[#141311]"
            >
              Delete article
            </h2>
            <p className="mt-2 text-sm text-[#6E6A63]">
              Do you want to delete{" "}
              <span className="font-medium text-[#141311]">
                &ldquo;{article.title}&rdquo;
              </span>
              ?
            </p>

            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsDeleteModalOpen(false)}
                className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-7 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98 disabled:pointer-events-none disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-full border border-[#B42318]/40 bg-[#B42318] px-7 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#991B1B] active:scale-98 disabled:pointer-events-none disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

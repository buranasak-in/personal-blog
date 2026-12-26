import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { showAppToast } from "@/lib/appToast";
import { useAuth } from "@/context/useAuth";
import { useAdminContent } from "@/context/useAdminContent";
import { ArticleForm } from "@/features/admin/components/ArticleForm";

export default function AdminCreateArticlePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { categories, createArticle } = useAdminContent();
  const isSubmittingRef = useRef(false);

  const handleCreate = (payload, status) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    const newArticle = {
      id: `art-${Date.now()}`,
      ...payload,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    createArticle(newArticle);

    if (status === "draft") {
      showAppToast({
        id: "admin-article-toast",
        variant: "success",
        title: "Create article and saved as draft",
        description: "You can publish article later",
      });
    } else {
      showAppToast({
        id: "admin-article-toast",
        variant: "success",
        title: "Create article and published",
        description: "Your article has been successfully published",
      });
    }

    navigate("/admin/articles", { replace: true });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-10 sm:py-10">
      <div className="rounded-2xl border border-[#C6A87C]/45 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <ArticleForm
          key="create"
          mode="create"
          categories={categories}
          defaultAuthor={
            currentUser?.name || currentUser?.username || "Thompson P."
          }
          onSubmitArticle={handleCreate}
        />
      </div>
    </div>
  );
}

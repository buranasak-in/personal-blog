import { useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { ArticleForm } from "@/features/admin/components/ArticleForm";

export default function AdminEditArticlePage({
  articles = [],
  categories = [],
  onUpdateArticle,
  onDeleteArticle,
}) {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const isSubmittingRef = useRef(false);

  const article = articles.find(
    (item) => String(item.id) === String(articleId),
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
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    const updatedArticle = {
      ...article,
      ...payload,
      status: targetStatus,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onUpdateArticle?.(updatedArticle);

    if (targetStatus === "draft") {
      toast.success("Article saved as draft", {
        id: "admin-article-toast",
        description: "You can publish article later",
      });
    } else {
      toast.success("Article updated", {
        id: "admin-article-toast",
        description: "Your changes have been saved",
      });
    }

    navigate("/admin/articles", { replace: true });
  };

  const handleDelete = () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    onDeleteArticle?.(article.id);
    toast.success("Article deleted", {
      id: "admin-article-toast",
    });
    navigate("/admin/articles", { replace: true });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-10 sm:py-10">
      <div className="rounded-2xl border border-[#C6A87C]/45 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <ArticleForm
          mode="edit"
          initialValues={article}
          categories={categories}
          defaultAuthor={article.author || "Admin"}
          onSubmitArticle={handleSave}
          onDeleteArticle={handleDelete}
        />
      </div>
    </div>
  );
}

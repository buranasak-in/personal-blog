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

  const article = articles.find(
    (item) => String(item.id) === String(articleId),
  );

  if (!article) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-12 sm:px-10">
        <div className="rounded-xl border border-[#E5E2DF] bg-white p-8 text-center">
          <h1 className="text-xl font-semibold text-[#26231E]">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-[#7A756E]">
            The article you are trying to edit does not exist or was deleted.
          </p>
          <Link
            to="/admin/articles"
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#26231E] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Article management</span>
          </Link>
        </div>
      </section>
    );
  }

  const handleSave = (payload, targetStatus) => {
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
    onDeleteArticle?.(article.id);
    toast.success("Article deleted", {
      id: "admin-article-toast",
    });
    navigate("/admin/articles", { replace: true });
  };

  return (
    <ArticleForm
      mode="edit"
      initialValues={article}
      categories={categories}
      defaultAuthor={article.author || "Admin"}
      onSubmitArticle={handleSave}
      onDeleteArticle={handleDelete}
    />
  );
}

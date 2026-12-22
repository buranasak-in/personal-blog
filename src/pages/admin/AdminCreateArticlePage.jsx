import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArticleForm } from "@/features/admin/components/ArticleForm";

export default function AdminCreateArticlePage({
  categories,
  currentUser,
  onCreateArticle,
}) {
  const navigate = useNavigate();

  const handleCreate = (payload, status) => {
    const newArticle = {
      id: `art-${Date.now()}`,
      ...payload,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onCreateArticle?.(newArticle);

    if (status === "draft") {
      toast.success("Create article and saved as draft", {
        id: "admin-article-toast",
        description: "You can publish article later",
      });
    } else {
      toast.success("Create article and published", {
        id: "admin-article-toast",
        description: "Your article has been successfully published",
      });
    }

    navigate("/admin/articles", { replace: true });
  };

  return (
    <ArticleForm
      mode="create"
      categories={categories}
      defaultAuthor={currentUser?.name || "Thompson P."}
      onSubmitArticle={handleCreate}
    />
  );
}

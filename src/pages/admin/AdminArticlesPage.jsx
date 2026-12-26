import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, RotateCcw, Plus, Trash2, Pencil, X } from "lucide-react";
import { showAppToast } from "@/lib/appToast";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAdminContent } from "@/context/useAdminContent";
import { ArticleStatusBadge } from "@/features/admin/components/ArticleStatusBadge";
import { useDialogLock } from "@/hooks/useDialogLock";

export default function AdminArticlesPage() {
  const {
    articles,
    categories: adminCategories,
    deleteArticle,
  } = useAdminContent();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [articleToDelete, setArticleToDelete] = useState(null);

  useDialogLock(Boolean(articleToDelete), () => setArticleToDelete(null));

  const categories = useMemo(() => {
    const unique = new Set([
      ...adminCategories,
      ...articles.map((item) => item.category).filter(Boolean),
    ]);
    return ["all", ...Array.from(unique)];
  }, [articles, adminCategories]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const normalizedCategory = categoryFilter.toLowerCase();

    return articles.filter((article) => {
      const matchesSearch =
        !normalizedQuery ||
        (article.title ?? "").toLowerCase().includes(normalizedQuery) ||
        (article.author ?? "").toLowerCase().includes(normalizedQuery);

      const matchesStatus =
        statusFilter === "all" || article.status === statusFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        (article.category ?? "").toLowerCase() === normalizedCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [articles, searchQuery, statusFilter, categoryFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "all" ||
    categoryFilter !== "all";

  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setCategoryFilter("all");
  };

  const handleConfirmDelete = () => {
    if (!articleToDelete) return;
    deleteArticle(articleToDelete.id);
    showAppToast({
      id: "admin-article-toast",
      variant: "success",
      title: "Article deleted",
    });
    setArticleToDelete(null);
  };

  const STATUS_LABELS = {
    all: "All statuses",
    published: "Published",
    draft: "Draft",
  };

  const getCategoryLabel = (category) =>
    category === "all" ? "All categories" : category;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-10 sm:py-10">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 border-b border-[#C6A87C]/35 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Workspace
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
            Article management
          </h1>
          <p className="mt-1 text-sm text-[#6E6A63]">
            Showing {filteredArticles.length} of {articles.length} articles
          </p>
        </div>

        <Link
          to="/admin/articles/new"
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-[#C6A87C]/50 bg-[#141311] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98 sm:self-auto"
        >
          <Plus className="h-4 w-4 text-[#C6A87C]" />
          <span>Create article</span>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8F7247]" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or author..."
              aria-label="Search articles"
              className="h-11 rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] pr-10 pl-10 text-sm text-[#141311] placeholder:text-[#A39E96] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#6E6A63] transition-all duration-150 hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter by status */}
        <div className="lg:col-span-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              aria-label="Filter by status"
              className="h-12 w-full cursor-pointer rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] px-4 text-base text-[#141311] transition focus:border-[#9A7B4F] focus:ring-[#C6A87C]/30 active:scale-98"
            >
              <SelectValue placeholder="All statuses">
                {STATUS_LABELS[statusFilter] ?? statusFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="min-w-(--radix-select-trigger-width) border-[#C6A87C]/40 bg-[#F4F1EA] p-1.5 text-[#141311]">
              <SelectItem
                value="all"
                className="cursor-pointer rounded-lg py-2.5 pr-9 pl-3 text-sm sm:text-base"
              >
                All statuses
              </SelectItem>
              <SelectItem
                value="published"
                className="cursor-pointer rounded-lg py-2.5 pr-9 pl-3 text-sm sm:text-base"
              >
                Published
              </SelectItem>
              <SelectItem
                value="draft"
                className="cursor-pointer rounded-lg py-2.5 pr-9 pl-3 text-sm sm:text-base"
              >
                Draft
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filter by category */}
        <div className="lg:col-span-3">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger
              aria-label="Filter by category"
              className="h-12 w-full cursor-pointer rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] px-4 text-base text-[#141311] transition focus:border-[#9A7B4F] focus:ring-[#C6A87C]/30 active:scale-98"
            >
              <SelectValue placeholder="All categories">
                {getCategoryLabel(categoryFilter)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="min-w-(--radix-select-trigger-width) border-[#C6A87C]/40 bg-[#F4F1EA] p-1.5 text-[#141311]">
              {categories.map((category) => (
                <SelectItem
                  key={category}
                  value={category}
                  className="cursor-pointer rounded-lg py-2.5 pr-9 pl-3 text-sm sm:text-base"
                >
                  {getCategoryLabel(category)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Articles Table */}
      <div className="overflow-hidden rounded-2xl border border-[#C6A87C]/50 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-180 border-collapse text-left text-sm">
            <thead className="border-b border-[#C6A87C]/45 bg-[#F3EFE6]">
              <tr className="text-[11px] font-semibold tracking-[0.14em] text-[#5C564E] uppercase">
                <th className="bg-[#F3EFE6] px-5 py-3.5">Title</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5">Category</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5">Status</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5">Updated</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4D7]">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr
                    key={article.id}
                    className="bg-white transition-colors hover:bg-[#FAF7F1]"
                  >
                    <td className="px-5 py-4 font-medium text-[#141311]">
                      {article.title}
                    </td>
                    <td className="px-5 py-4 text-[#5C564E]">
                      {article.category}
                    </td>
                    <td className="px-5 py-4">
                      <ArticleStatusBadge status={article.status} />
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-[#6E6A63]">
                      {article.updatedAt}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/admin/articles/${article.id}/edit`}
                          aria-label={`Edit ${article.title}`}
                          className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setArticleToDelete(article)}
                          aria-label={`Delete ${article.title}`}
                          className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#FEF3F2] hover:text-[#B42318] active:scale-98"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-5 py-14 text-center">
                    <p className="font-editorial text-lg font-medium text-[#141311]">
                      No articles match your filters
                    </p>
                    <p className="mt-1 text-xs text-[#6E6A63]">
                      Try another keyword or clear your active filters.
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-5 py-2 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[#8F7247]" />
                        Reset filters
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {articleToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-article-dialog-title"
          onClick={() => setArticleToDelete(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#C6A87C]/40 bg-[#F4F1EA] px-7 py-8 text-center shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
          >
            <button
              type="button"
              onClick={() => setArticleToDelete(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6E6A63] transition hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98"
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
                “{articleToDelete.title}”
              </span>
              ?
            </p>

            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setArticleToDelete(null)}
                className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-7 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-full border border-[#B42318]/40 bg-[#B42318] px-7 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#991B1B] active:scale-98"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

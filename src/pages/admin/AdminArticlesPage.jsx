import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, RotateCcw, Plus, Trash2, Pencil, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { INITIAL_ADMIN_ARTICLES } from "@/features/admin/data/mockAdminData";
import { ArticleStatusBadge } from "@/features/admin/components/ArticleStatusBadge";

export default function AdminArticlesPage({
  articles = INITIAL_ADMIN_ARTICLES,
  categories: propCategories = [],
  onDeleteArticle,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");


  const categories = useMemo(() => {
    const unique = new Set([
      ...propCategories,
      ...articles.map((item) => item.category).filter(Boolean),
    ]);
    return ["all", ...Array.from(unique)];
  }, [articles, propCategories]);


  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesSearch =
        !normalizedQuery ||
        (article.title ?? "").toLowerCase().includes(normalizedQuery) ||
        (article.author ?? "").toLowerCase().includes(normalizedQuery);

      const matchesStatus =
        statusFilter === "all" || article.status === statusFilter;

      const matchesCategory =
        categoryFilter === "all" || article.category === categoryFilter;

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

  return (
    <section className="mx-auto max-w-6xl px-6 py-8 sm:px-10">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 border-b border-[#EAE7E1] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#26231E]">
            Article management
          </h1>
          <p className="mt-1 text-sm text-[#7A756E]">
            Showing {filteredArticles.length} of {articles.length} articles
          </p>
        </div>

        <Link
          to="/admin/articles/new"
          className="inline-flex items-center gap-2 self-start rounded-full bg-[#26231E] px-5 py-2.5 text-sm font-medium text-white cursor-pointer hover:opacity-90 active:scale-98 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Create article</span>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8E8981]" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or author..."
              aria-label="Search articles"
              className="h-11 rounded-lg border-[#D8D5D0] bg-white pr-10 pl-10 text-[#26231E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#7A756E] transition-all duration-150 hover:bg-[#f0eeeb] hover:text-[#2c2b27] active:scale-98"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              aria-label="Filter by status"
              className="h-11 w-full cursor-pointer rounded-lg border-[#D8D5D0] bg-white px-3 text-sm text-[#26231E] transition active:scale-98"
            >
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="cursor-pointer">
                All statuses
              </SelectItem>
              <SelectItem value="published" className="cursor-pointer">
                Published
              </SelectItem>
              <SelectItem value="draft" className="cursor-pointer">
                Draft
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-3">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger
              aria-label="Filter by category"
              className="h-11 w-full cursor-pointer rounded-lg border-[#D8D5D0] bg-white px-3 text-sm text-[#26231E] transition active:scale-98"
            >
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem
                  key={category}
                  value={category}
                  className="cursor-pointer"
                >
                  {category === "all" ? "All categories" : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Articles Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E5E2DF] bg-white">
        <table className="w-full min-w-160 border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#EAE7E1] bg-[#F7F5F2] text-[#6E6961]">
              <th className="px-5 py-3.5 font-medium">Title</th>
              <th className="px-5 py-3.5 font-medium">Category</th>
              <th className="px-5 py-3.5 font-medium">Status</th>
              <th className="px-5 py-3.5 font-medium">Updated</th>
              <th className="px-5 py-3.5 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE6]">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <tr
                  key={article.id}
                  className="transition-colors hover:bg-[#FAF9F7]"
                >
                  <td className="px-5 py-4 font-medium text-[#26231E]">
                    {article.title}
                  </td>
                  <td className="px-5 py-4 text-[#5A554F]">
                    {article.category}
                  </td>
                  <td className="px-5 py-4">
                    <ArticleStatusBadge status={article.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#7A756E]">
                    {article.updatedAt}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        to={`/admin/articles/${article.id}/edit`}
                        aria-label={`Edit ${article.title}`}
                        className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#F5F3EF] hover:text-[#26231E] active:scale-98"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      {onDeleteArticle && (
                        <button
                          type="button"
                          onClick={() => onDeleteArticle(article.id)}
                          aria-label={`Delete ${article.title}`}
                          className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#F5F3EF] hover:text-[#B42318] active:scale-98"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <p className="text-sm font-medium text-[#26231E]">
                    No articles match your filters
                  </p>
                  <p className="mt-1 text-xs text-[#7A756E]">
                    Try another keyword or clear your active filters.
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D8D5D0] bg-white px-4 py-2 text-xs font-medium text-[#26231E] transition hover:bg-[#F7F5F2] active:scale-98"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset filters
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

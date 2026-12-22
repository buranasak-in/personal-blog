import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { INITIAL_ADMIN_CATEGORIES } from "@/features/admin/data/mockAdminData";

export default function AdminCategoriesPage({
  categories = INITIAL_ADMIN_CATEGORIES,
  articles = [],
  onAddCategory,
  onRenameCategory,
  onDeleteCategory,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingName, setEditingName] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  useEffect(() => {
    if (!categoryToDelete) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setCategoryToDelete(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [categoryToDelete]);

  const articleCountByCategory = useMemo(() => {
    const map = new Map();
    for (const article of articles) {
      if (!article.category) continue;
      map.set(article.category, (map.get(article.category) || 0) + 1);
    }
    return map;
  }, [articles]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((cat) => cat.toLowerCase().includes(q));
  }, [categories, searchQuery]);

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) {
      setErrorMessage("Please enter a category name.");
      return;
    }

    const exists = categories.some(
      (cat) => cat.toLowerCase() === trimmed.toLowerCase(),
    );
    if (exists) {
      setErrorMessage("This category already exists.");
      return;
    }

    setErrorMessage("");
    onAddCategory?.(trimmed);
    setNewCategoryName("");
    toast.success("Category added", { id: "admin-category-toast" });
  };

  const startEdit = (category) => {
    setEditingName(category);
    setEditingValue(category);
    setErrorMessage("");
  };

  const cancelEdit = () => {
    setEditingName(null);
    setEditingValue("");
    setErrorMessage("");
  };

  const saveEdit = (oldName) => {
    const trimmed = editingValue.trim();
    if (!trimmed) {
      setErrorMessage("Category name cannot be empty.");
      return;
    }

    const duplicated = categories.some(
      (cat) => cat !== oldName && cat.toLowerCase() === trimmed.toLowerCase(),
    );
    if (duplicated) {
      setErrorMessage("This category already exists.");
      return;
    }

    setErrorMessage("");
    onRenameCategory?.(oldName, trimmed);
    setEditingName(null);
    setEditingValue("");
    toast.success("Category updated", { id: "admin-category-toast" });
  };

  const requestDelete = (category) => {
    const usedCount = articleCountByCategory.get(category) || 0;
    if (usedCount > 0) {
      toast.error("Cannot delete category in use", {
        id: "admin-category-toast",
        description: `${usedCount} article(s) still use "${category}".`,
      });
      return;
    }

    setCategoryToDelete(category);
  };

  const handleConfirmDelete = () => {
    if (!categoryToDelete) return;
    const target = categoryToDelete;
    setCategoryToDelete(null);

    const usedCount = articleCountByCategory.get(target) || 0;
    if (usedCount > 0) {
      toast.error("Cannot delete category in use", {
        id: "admin-category-toast",
        description: `${usedCount} article(s) still use "${target}".`,
      });
      return;
    }

    onDeleteCategory?.(target);
    toast.success("Category deleted", { id: "admin-category-toast" });
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-8 sm:px-10">
      {/* Header */}
      <div className="mb-6 border-b border-[#EAE7E1] pb-5">
        <h1 className="text-2xl font-semibold text-[#26231E]">
          Category management
        </h1>
        <p className="mt-1 text-sm text-[#7A756E]">
          {categories.length} categories total
        </p>
      </div>

      {/* Add Category */}
      <form
        onSubmit={handleAdd}
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <Input
          value={newCategoryName}
          onChange={(e) => {
            setNewCategoryName(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder="New category name..."
          aria-label="New category name"
          className="h-11 max-w-sm rounded-lg border-[#D8D5D0] bg-white"
        />
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#26231E] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
        >
          <Plus className="h-4 w-4" />
          <span>Add category</span>
        </button>
      </form>

      {errorMessage && (
        <p className="mb-4 text-xs text-[#E15566]">{errorMessage}</p>
      )}

      {/* Search */}
      <div className="relative mb-5 flex max-w-sm items-center">
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8E8981]" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search category..."
          aria-label="Search category"
          className="h-10 rounded-lg border-[#D8D5D0] bg-white pr-10 pl-10 text-sm"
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

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E5E2DF] bg-white">
        <table className="w-full min-w-120 border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#EAE7E1] bg-[#F7F5F2] text-[#6E6961]">
              <th className="px-5 py-3.5 font-medium">Category</th>
              <th className="px-5 py-3.5 font-medium">Articles</th>
              <th className="px-5 py-3.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE6]">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => {
                const isEditing = editingName === category;
                const count = articleCountByCategory.get(category) || 0;

                return (
                  <tr key={category} className="hover:bg-[#FAF9F7]">
                    <td className="px-5 py-3.5 font-medium text-[#26231E]">
                      {isEditing ? (
                        <Input
                          value={editingValue}
                          onChange={(e) => setEditingValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              saveEdit(category);
                            }
                            if (e.key === "Escape") cancelEdit();
                          }}
                          className="h-9 max-w-xs rounded-lg border-[#26231E] bg-white"
                          autoFocus
                        />
                      ) : (
                        category
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-[#7A756E]">{count}</td>
                    <td className="px-5 py-3.5 text-right">
                      {isEditing ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => saveEdit(category)}
                            aria-label="Save category"
                            className="cursor-pointer rounded-lg p-1.5 text-[#027A48] transition hover:bg-[#ECFDF3] active:scale-98"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            aria-label="Cancel editing"
                            className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#F5F3EF] active:scale-98"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEdit(category)}
                            aria-label={`Edit ${category}`}
                            className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#F5F3EF] hover:text-[#26231E] active:scale-98"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDelete(category)}
                            aria-label={`Delete ${category}`}
                            className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#FEF3F2] hover:text-[#B42318] active:scale-98"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="px-5 py-10 text-center text-sm text-[#7A756E]"
                >
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {categoryToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-category-dialog-title"
          onClick={() => setCategoryToDelete(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-white px-7 py-8 text-center shadow-xl"
          >
            <button
              type="button"
              onClick={() => setCategoryToDelete(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#7A756E] transition hover:bg-[#F5F3EF] hover:text-[#26231E] active:scale-98"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="delete-category-dialog-title"
              className="text-xl font-semibold text-[#26231E]"
            >
              Delete category
            </h2>
            <p className="mt-2 text-sm text-[#7A756E]">
              Do you want to delete &ldquo;{categoryToDelete}&rdquo;?
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="cursor-pointer rounded-full border border-[#C8C3BC] bg-white px-7 py-2.5 text-sm font-medium text-[#26231E] transition hover:bg-[#F5F3EF] active:scale-98"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-full bg-[#26231E] px-7 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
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

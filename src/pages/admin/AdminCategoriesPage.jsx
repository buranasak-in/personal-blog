import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, Check, X } from "lucide-react";
import { showAppToast } from "@/lib/appToast";
import { Input } from "@/components/ui/input";
import { useAdminContent } from "@/context/useAdminContent";

export default function AdminCategoriesPage() {
  const { categories, articles, addCategory, renameCategory, deleteCategory } =
    useAdminContent();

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
    addCategory(trimmed);
    setNewCategoryName("");
    showAppToast({
      id: "admin-category-toast",
      variant: "success",
      title: "Category added",
    });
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
    renameCategory(oldName, trimmed);
    setEditingName(null);
    setEditingValue("");
    showAppToast({
      id: "admin-category-toast",
      variant: "success",
      title: "Category updated",
    });
  };

  const requestDelete = (category) => {
    const usedCount = articleCountByCategory.get(category) || 0;
    if (usedCount > 0) {
      showAppToast({
        id: "admin-category-toast",
        variant: "error",
        title: "Cannot delete category in use",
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
      showAppToast({
        id: "admin-category-toast",
        variant: "error",
        title: "Cannot delete category in use",
        description: `${usedCount} article(s) still use "${target}".`,
      });
      return;
    }

    deleteCategory(target);
    showAppToast({
      id: "admin-category-toast",
      variant: "success",
      title: "Category deleted",
    });
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-10 sm:py-10">
      {/* Header */}
      <div className="mb-6 border-b border-[#C6A87C]/35 pb-5">
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
          Editorial Workspace
        </p>
        <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
          Category management
        </h1>
        <p className="mt-1 text-sm text-[#6E6A63]">
          {categories.length} categories total
        </p>
      </div>

      {/* Add Category */}
      <form
        onSubmit={handleAdd}
        className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <Input
          value={newCategoryName}
          onChange={(e) => {
            setNewCategoryName(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
          placeholder="New category name..."
          aria-label="New category name"
          className="h-11 max-w-sm rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] px-3.5 text-sm text-[#141311] placeholder:text-[#A39E96] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
        />
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C6A87C]/50 bg-[#141311] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
        >
          <Plus className="h-4 w-4 text-[#C6A87C]" />
          <span>Add category</span>
        </button>
      </form>

      {errorMessage && (
        <p className="mb-4 text-xs text-[#E15566]">{errorMessage}</p>
      )}

      {/* Search */}
      <div className="relative mb-6 flex max-w-sm items-center">
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8F7247]" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search category..."
          aria-label="Search category"
          className="h-10 rounded-xl border-[#C6A87C]/45 bg-[#FAF9F7] pr-10 pl-10 text-sm text-[#141311] placeholder:text-[#A39E96] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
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

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#C6A87C]/50 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-120 border-collapse text-left text-sm">
            <thead className="border-b border-[#C6A87C]/45 bg-[#F3EFE6]">
              <tr className="text-[11px] font-semibold tracking-[0.14em] text-[#5C564E] uppercase">
                <th className="bg-[#F3EFE6] px-5 py-3.5">Category</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5">Articles</th>
                <th className="bg-[#F3EFE6] px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4D7]">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => {
                  const isEditing = editingName === category;
                  const count = articleCountByCategory.get(category) || 0;

                  return (
                    <tr
                      key={category}
                      className="bg-white transition-colors hover:bg-[#FAF7F1]"
                    >
                      <td className="px-5 py-3.5 font-medium text-[#141311]">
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
                            className="h-9 max-w-xs rounded-lg border-[#9A7B4F] bg-[#FAF9F7] px-3 text-sm text-[#141311] focus-visible:ring-[#C6A87C]/30"
                            autoFocus
                          />
                        ) : (
                          category
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#5C564E]">{count}</td>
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
                              className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#EFECE6] active:scale-98"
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
                              className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => requestDelete(category)}
                              aria-label={`Delete ${category}`}
                              className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#FEF3F2] hover:text-[#B42318] active:scale-98"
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
                    className="px-5 py-12 text-center text-sm text-[#6E6A63]"
                  >
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {categoryToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-category-dialog-title"
          onClick={() => setCategoryToDelete(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#C6A87C]/40 bg-[#F4F1EA] px-7 py-8 text-center shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
          >
            <button
              type="button"
              onClick={() => setCategoryToDelete(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6E6A63] transition hover:bg-[#EFECE6] hover:text-[#141311] active:scale-98"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
              Confirm Removal
            </p>
            <h2
              id="delete-category-dialog-title"
              className="font-editorial mt-1.5 text-2xl font-medium text-[#141311]"
            >
              Delete category
            </h2>
            <p className="mt-2 text-sm text-[#6E6A63]">
              Do you want to delete{" "}
              <span className="font-medium text-[#141311]">
                &ldquo;{categoryToDelete}&rdquo;
              </span>
              ?
            </p>

            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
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

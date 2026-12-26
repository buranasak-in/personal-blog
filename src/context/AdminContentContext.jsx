import { useCallback, useMemo, useState } from "react";
import {
  INITIAL_ADMIN_ARTICLES,
  INITIAL_ADMIN_CATEGORIES,
} from "@/features/admin/data/mockAdminData";
import { AdminContentContext } from "./useAdminContent";

export function AdminContentProvider({ children }) {
  const [articles, setArticles] = useState(INITIAL_ADMIN_ARTICLES);
  const [categories, setCategories] = useState(INITIAL_ADMIN_CATEGORIES);

  const createArticle = useCallback((newArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
  }, []);

  const updateArticle = useCallback((updatedArticle) => {
    setArticles((prev) =>
      prev.map((item) =>
        item.id === updatedArticle.id ? updatedArticle : item,
      ),
    );
  }, []);

  const deleteArticle = useCallback((id) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCategory = useCallback((name) => {
    setCategories((prev) => (prev.includes(name) ? prev : [...prev, name]));
  }, []);

  const renameCategory = useCallback((oldName, newName) => {
    setCategories((prev) =>
      prev.map((cat) => (cat === oldName ? newName : cat)),
    );
    setArticles((prev) =>
      prev.map((article) =>
        article.category === oldName
          ? { ...article, category: newName }
          : article,
      ),
    );
  }, []);

  const deleteCategory = useCallback((name) => {
    setCategories((prev) => prev.filter((cat) => cat !== name));
  }, []);

  const value = useMemo(
    () => ({
      articles,
      categories,
      createArticle,
      updateArticle,
      deleteArticle,
      addCategory,
      renameCategory,
      deleteCategory,
    }),
    [
      articles,
      categories,
      createArticle,
      updateArticle,
      deleteArticle,
      addCategory,
      renameCategory,
      deleteCategory,
    ],
  );

  return (
    <AdminContentContext.Provider value={value}>
      {children}
    </AdminContentContext.Provider>
  );
}

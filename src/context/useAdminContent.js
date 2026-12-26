import { createContext, useContext } from "react";

export const AdminContentContext = createContext(null);

export function useAdminContent() {
  const context = useContext(AdminContentContext);
  if (!context) {
    throw new Error(
      "useAdminContent must be used within an AdminContentProvider",
    );
  }
  return context;
}

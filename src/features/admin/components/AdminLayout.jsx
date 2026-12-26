import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout() {
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] text-[#141311]">
      {/* Desktop / Tablet sidebar */}
      <div className="hidden md:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <AdminSidebar onLogout={logout} />
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="admin-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
          className="fixed inset-0 z-50 flex overflow-y-auto md:hidden"
        >
          <div className="max-w-[80vw] shrink-0">
            <AdminSidebar
              onLogout={logout}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </div>
          <button
            type="button"
            aria-label="Close backdrop"
            onClick={() => setMobileOpen(false)}
            className="flex-1 cursor-pointer bg-[#141311]/55 backdrop-blur-xs transition-opacity"
          />
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <div className="flex items-center justify-between border-b border-[#C6A87C]/35 bg-[#F4F1EA]/95 px-4 py-3 backdrop-blur-xs md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
            aria-expanded={mobileOpen}
            aria-controls="admin-mobile-drawer"
            className="flex cursor-pointer items-center gap-2 rounded-full border border-[#C6A87C]/40 bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
          >
            <Menu className="h-4 w-4 text-[#8F7247]" />
            <span>Admin menu</span>
          </button>
        </div>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout({ onLogout }) {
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
    <div className="flex min-h-screen bg-[#FAF9F7] text-[#26231E]">
      {/* Desktop / Tablet sidebar */}
      <div className="hidden md:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <AdminSidebar onLogout={onLogout} />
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
              onLogout={onLogout}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </div>
          <button
            type="button"
            aria-label="Close backdrop"
            onClick={() => setMobileOpen(false)}
            className="flex-1 cursor-pointer bg-black/30 transition-opacity"
          />
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <div className="flex items-center justify-between border-b border-[#E5E2DF] bg-[#F1EFEA] px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
            aria-expanded={mobileOpen}
            aria-controls="admin-mobile-drawer"
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-[#26231E] transition hover:bg-[#E5E2DF] active:scale-98"
          >
            <Menu className="h-5 w-5" />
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

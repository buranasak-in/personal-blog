import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout({ onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#FAF9F7] text-[#26231E]">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen">
          <AdminSidebar onLogout={onLogout} />
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <AdminSidebar
            onLogout={onLogout}
            onCloseMobile={() => setMobileOpen(false)}
          />
          <button
            type="button"
            aria-label="Close backdrop"
            onClick={() => setMobileOpen(false)}
            className="flex-1 cursor-pointer bg-black/30 transition-opacity"
          />
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[#E5E2DF] bg-[#F1EFEA] px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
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

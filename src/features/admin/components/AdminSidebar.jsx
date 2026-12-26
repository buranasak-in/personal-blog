import { Link, NavLink } from "react-router-dom";
import {
  Bell,
  ExternalLink,
  FileText,
  Folder,
  LogOut,
  RotateCcw,
  User,
  X,
} from "lucide-react";
import { useNotifications } from "@/features/notifications/context/NotificationsContext";

const ADMIN_NAV_ITEMS = [
  { to: "/admin/articles", label: "Article management", icon: FileText },
  { to: "/admin/categories", label: "Category management", icon: Folder },
  { to: "/admin/profile", label: "Profile", icon: User },
  { to: "/admin/notifications", label: "Notification", icon: Bell },
  { to: "/admin/reset-password", label: "Reset password", icon: RotateCcw },
];

export function AdminSidebar({ onLogout, onCloseMobile }) {
  const { unreadCount = 0 } = useNotifications();

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-[#C6A87C]/25 bg-[#141311] text-[#F4F1EA]">
      {/* Brand header */}
      <div className="flex items-start justify-between border-b border-[#C6A87C]/20 px-6 pt-7 pb-6">
        <div>
          <Link
            to="/admin"
            onClick={onCloseMobile}
            className="font-editorial inline-block cursor-pointer text-3xl font-medium tracking-tight text-[#F4F1EA] transition active:scale-98"
          >
            hh<span className="text-[#C6A87C]">.</span>
          </Link>
          <p className="mt-1.5 text-[11px] font-medium tracking-[0.22em] text-[#C6A87C] uppercase">
            Admin panel
          </p>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="cursor-pointer rounded-lg p-1.5 text-[#B8B1A6] transition hover:bg-[#1E1C19] hover:text-[#F4F1EA] active:scale-98 md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Main navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex-1 space-y-1.5 px-3 py-4"
      >
        {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const showBadge = to === "/admin/notifications" && unreadCount > 0;

          return (
            <NavLink
              key={to}
              to={to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium tracking-[0.08em] transition ${
                  isActive
                    ? "border-[#C6A87C]/60 bg-[#F4F1EA] text-[#141311] shadow-xs"
                    : "border-transparent text-[#B8B1A6] hover:border-[#C6A87C]/20 hover:bg-[#1E1C19] hover:text-[#F4F1EA]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#8F7247]" : "text-[#C6A87C]/80"
                    }`}
                    strokeWidth={1.75}
                  />
                  <span className="min-w-0 flex-1 truncate">{label}</span>
                  {showBadge && (
                    <span
                      className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums ${
                        isActive
                          ? "bg-[#141311] text-[#F4F1EA]"
                          : "bg-[#C6A87C]/20 text-[#F4F1EA]"
                      }`}
                    >
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer actions */}
      <div className="space-y-0.5 border-t border-[#C6A87C]/20 px-3 py-3">
        <Link
          to="/"
          onClick={onCloseMobile}
          className="flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#B8B1A6] transition hover:bg-[#1E1C19] hover:text-[#F4F1EA]"
        >
          <ExternalLink
            className="h-4 w-4 shrink-0 text-[#C6A87C]/80"
            strokeWidth={1.75}
          />
          <span>hh. website</span>
        </Link>

        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            onLogout?.();
          }}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium tracking-[0.08em] text-[#B8B1A6] transition hover:bg-[#1E1C19] hover:text-[#F39AA5]"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}

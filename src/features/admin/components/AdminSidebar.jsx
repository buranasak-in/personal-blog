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

const ADMIN_NAV_ITEMS = [
  { to: "/admin/articles", label: "Article management", icon: FileText },
  { to: "/admin/categories", label: "Category management", icon: Folder },
  { to: "/admin/profile", label: "Profile", icon: User },
  { to: "/admin/notifications", label: "Notification", icon: Bell },
  { to: "/admin/reset-password", label: "Reset password", icon: RotateCcw },
];

export function AdminSidebar({ onLogout, onCloseMobile }) {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-[#E5E2DF] bg-[#F1EFEA] text-[#43403B]">
      {/* Brand header */}
      <div className="flex items-start justify-between px-6 pt-7 pb-6">
        <div>
          <Link
            to="/admin"
            onClick={onCloseMobile}
            className="inline-block cursor-pointer text-3xl font-bold tracking-tight text-[#26231E] transition active:scale-98"
          >
            hh<span className="text-[#12B76A]">.</span>
          </Link>
          <p className="mt-1 text-sm font-medium text-[#E5A96A]">Admin panel</p>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#E5E2DF] active:scale-98 md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Main navigation */}
      <nav className="flex-1 space-y-1 px-2">
        {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm transition active:scale-98 ${
                isActive
                  ? "bg-[#DFDCD5] font-medium text-[#26231E]"
                  : "text-[#5A554F] hover:bg-[#E7E4DD] hover:text-[#26231E]"
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer actions */}
      <div className="border-t border-[#E2DFD9] py-2">
        <Link
          to="/"
          onClick={onCloseMobile}
          className="flex cursor-pointer items-center gap-3 px-6 py-3 text-sm text-[#5A554F] transition hover:bg-[#E7E4DD] hover:text-[#26231E] active:scale-98"
        >
          <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>hh. website</span>
        </Link>

        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            onLogout?.();
          }}
          className="flex w-full cursor-pointer items-center gap-3 px-6 py-3 text-left text-sm text-[#5A554F] transition hover:bg-[#E7E4DD] hover:text-[#26231E] active:scale-98"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}

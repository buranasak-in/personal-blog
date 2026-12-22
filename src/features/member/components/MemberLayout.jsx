import { NavLink } from "react-router-dom";
import { User, RotateCcw } from "lucide-react";
import { UserAvatar } from "./UserAvatar";

const NAV_ITEMS = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/reset-password", label: "Reset password", icon: RotateCcw },
];

export function MemberLayout({ user, pageTitle, children }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header row */}
      <div className="mb-6 flex flex-wrap items-center gap-3 sm:mb-8 sm:gap-4">
        <UserAvatar
          src={user?.avatarUrl}
          alt={user?.name || "Member"}
          sizeClass="h-11 w-11 sm:h-12 sm:w-12"
          iconClass="h-5 w-5"
        />
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-[#7A756E] sm:text-xl">
            {user?.name || "Member"}
          </span>
          <span className="h-5 w-px bg-[#D8D5D0]" />
          <h1 className="text-lg font-bold text-[#26231E] sm:text-xl">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-start md:gap-10">
        <nav
          aria-label="Member settings"
          className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-1 md:overflow-visible md:pb-0"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#EFECE6] text-[#26231E]"
                    : "text-[#7A756E] hover:bg-[#F3F1ED] hover:text-[#26231E]"
                }`
              }
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="min-w-0 rounded-2xl bg-[#EFECE6]/70 p-5 sm:p-10">
          {children}
        </div>
      </div>
    </section>
  );
}

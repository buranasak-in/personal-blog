import { NavLink } from "react-router-dom";
import { User, RotateCcw } from "lucide-react";
import { UserAvatar } from "./UserAvatar";

const NAV_ITEMS = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/reset-password", label: "Reset password", icon: RotateCcw },
];

export function MemberLayout({ user, pageTitle, children }) {
  return (
    <section className="min-h-[calc(100vh-14rem)] w-full bg-linear-to-b from-[#F6F2E9] via-[#EDE5D6] to-[#E4D9C6] text-[#141311]">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Header row */}
        <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-[#C6A87C]/35 pb-5 sm:mb-8 sm:gap-4">
          <UserAvatar
            src={user?.avatarUrl}
            alt={user?.name || "Member"}
            sizeClass="h-11 w-11 sm:h-12 sm:w-12"
            iconClass="h-5 w-5"
          />
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium tracking-[0.14em] text-[#8F7247] uppercase sm:text-base">
              {user?.name || "Member"}
            </span>
            <span className="h-5 w-px bg-[#C6A87C]/50" />
            <h1 className="font-editorial text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Sidebar + Content */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-start md:gap-10">
          <nav
            aria-label="Member settings"
            className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-1.5 md:overflow-visible md:pb-0"
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-full border px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors md:rounded-xl ${
                    isActive
                      ? "border-[#C6A87C]/60 bg-[#141311] text-[#F4F1EA] shadow-xs"
                      : "border-[#C6A87C]/25 bg-white/75 text-[#6E6A63] hover:border-[#C6A87C]/55 hover:bg-white hover:text-[#141311]"
                  }`
                }
              >
                <Icon className="h-4 w-4 text-current" strokeWidth={1.75} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="min-w-0 rounded-2xl border border-[#C6A87C]/50 bg-white p-5 shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-10">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

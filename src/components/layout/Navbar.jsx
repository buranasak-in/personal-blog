import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut, Menu, RotateCcw, Shield, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/features/member/components/UserAvatar";
import { NotificationDetailModal } from "@/components/notifications/NotificationDetailModal";
import { useNotifications } from "@/context/NotificationsContext";

const NAV_ITEMS = [
  { id: "home", label: "Home", to: "/", hash: "" },
  {
    id: "trending",
    label: "Trending",
    to: "/",
    hash: "trending",
  },
  {
    id: "latest-articles",
    label: "Articles",
    to: "/",
    hash: "latest-articles",
  },
  { id: "footer", label: "Contact us", to: "/", hash: "footer" },
];

const AUTH_BUTTON_STYLES = {
  secondary:
    "cursor-pointer rounded-full border border-[#C6A87C]/35 bg-[#141311] px-6 py-2 text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#2A2621] active:scale-98",
  primary:
    "cursor-pointer rounded-full bg-[#F4F1EA] px-6 py-2 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition-all duration-150 hover:bg-[#B8986A] active:scale-98",
};

function scrollToTarget(targetId) {
  if (!targetId) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar({ currentUser, onLogout, onLoginClick, onSignupClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname, hash } = location;

  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimeoutRef = useRef(null);

  // Scroll to target after cross-route navigation
  useEffect(() => {
    const stateScrollTo = location.state?.scrollTo;
    const hashScrollTo = hash.replace("#", "");
    const targetId = stateScrollTo || hashScrollTo;

    if (pathname !== "/" || !targetId) return;

    let attempts = 0;
    let rafId = 0;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        if (stateScrollTo) {
          navigate(pathname + (hash || ""), { replace: true, state: null });
        }
        return;
      }

      if (attempts < 10) {
        attempts += 1;
        rafId = requestAnimationFrame(tryScroll);
      }
    };

    rafId = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash, location.state, navigate]);

  useEffect(() => {
    return () => {
      if (scrollLockTimeoutRef.current) {
        clearTimeout(scrollLockTimeoutRef.current);
      }
    };
  }, []);

  // Subtle scroll-spy on home page
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const updateActiveSection = () => {
      if (isProgrammaticScrollRef.current) return;

      const trendingEl = document.getElementById("trending");
      const articlesEl = document.getElementById("latest-articles");
      const footerEl = document.getElementById("footer");

      const docHeight = document.documentElement.scrollHeight;
      const scrolledToBottom =
        window.innerHeight + window.scrollY >= docHeight - 40;

      if (
        scrolledToBottom &&
        footerEl &&
        docHeight > window.innerHeight + 120
      ) {
        setActiveSection("footer");
        return;
      }

      const threshold = Math.max(160, Math.round(window.innerHeight * 0.25));

      if (articlesEl) {
        const articlesTop = articlesEl.getBoundingClientRect().top;
        if (articlesTop <= threshold) {
          setActiveSection("latest-articles");
          return;
        }
      }

      if (trendingEl) {
        const trendingTop = trendingEl.getBoundingClientRect().top;
        if (trendingTop <= threshold) {
          setActiveSection("trending");
          return;
        }
      }

      setActiveSection("home");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  const handleNavClick = (event, item) => {
    event.preventDefault();

    if (pathname === "/") {
      isProgrammaticScrollRef.current = true;
      setActiveSection(item.id);
      scrollToTarget(item.hash);

      if (item.hash) {
        window.history.replaceState(null, "", `/#${item.hash}`);
      } else if (hash) {
        window.history.replaceState(null, "", "/");
      }

      if (scrollLockTimeoutRef.current) {
        clearTimeout(scrollLockTimeoutRef.current);
      }
      scrollLockTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 750);
      return;
    }

    navigate("/", { state: { scrollTo: item.hash || "top" } });
  };

  // Support explicit "top" scroll when coming from another route to Home
  useEffect(() => {
    if (pathname === "/" && location.state?.scrollTo === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      navigate("/", { replace: true, state: null });
    }
  }, [pathname, location.state, navigate]);

  const handleSelectNotification = (item) => {
    if (item.unread) {
      markAsRead(item.id);
    }

    setNotifOpen(false);
    requestAnimationFrame(() => {
      setSelectedNotification(item);
    });
  };

  const handleViewNotification = (item) => {
    const path = item.targetPath;
    setSelectedNotification(null);
    if (!path) return;
    if (path.startsWith("/admin") && currentUser?.role !== "admin") return;
    navigate(path);
  };

  const handleLogin = () => {
    if (onLoginClick) {
      onLoginClick();
      return;
    }
    navigate("/login");
  };

  const handleSignup = () => {
    if (onSignupClick) {
      onSignupClick();
      return;
    }
    navigate("/signup");
  };

  const handleLogout = () => {
    onLogout?.();
    navigate("/");
  };

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-[#141311] text-[#F4F1EA] shadow-none">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            title="L'ESSENCE JOURNAL"
            className="font-editorial text-3xl font-semibold tracking-wide text-[#F4F1EA] transition-opacity hover:opacity-90"
          >
            LJ<span className="text-[#C6A87C]">.</span>
          </Link>

          {/* Center: Segmented Nav Pill */}
          <div className="hidden items-center gap-1 rounded-full border border-[#C6A87C]/25 bg-[#1B1916] p-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;

              return (
                <Link
                  key={item.id}
                  to={item.hash ? `${item.to}#${item.hash}` : item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.08em] transition-all duration-150 ${
                    isActive
                      ? "bg-[#F4F1EA] text-[#141311] shadow-sm"
                      : "text-[#C7C0B5] hover:bg-[#F4F1EA]/15 hover:text-[#F4F1EA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          {currentUser ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notification Dropdown */}
              <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                <DropdownMenuTrigger
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/55 bg-[#F4F1EA]/92 text-[#141311] shadow-[0_6px_18px_rgba(20,19,17,0.16)] transition-colors hover:border-[#C6A87C] hover:bg-white active:scale-95 data-[state=open]:border-[#C6A87C] data-[state=open]:bg-white focus:outline-none"
                >
                  <Bell className="h-4 w-4 text-[#141311]" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#16A34A] ring-2 ring-[#F4F1EA]" />
                  )}
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-[#C6A87C]/50 bg-white p-1.5 text-[#141311] shadow-[0_18px_45px_rgba(20,19,17,0.12)]"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center justify-between rounded-xl bg-[#FAF9F7] px-3 py-2 text-xs font-semibold text-[#141311]">
                      <span>Notifications</span>
                      <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-medium text-[#166534]">
                        {unreadCount} unread
                      </span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="my-1 bg-[#EAE4D7]" />
                  {notifications.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-[#6E6A63]">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        onClick={() => handleSelectNotification(item)}
                        className="group flex cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left text-[#141311] transition-colors focus:bg-[#F3EFE6] focus:text-[#141311] data-highlighted:bg-[#F3EFE6] data-highlighted:text-[#141311]"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`text-xs ${
                              item.unread
                                ? "font-semibold text-[#141311]"
                                : "font-medium text-[#43403B]"
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.unread && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A] ring-2 ring-[#16A34A]/20" />
                          )}
                        </div>
                        <span className="text-[11px] text-[#6E6A63] group-focus:text-[#141311] group-data-highlighted:text-[#141311]">
                          {item.timeLabel || item.createdAt || item.time}
                        </span>
                      </DropdownMenuItem>
                    ))
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full border border-[#C6A87C]/55 bg-[#F4F1EA] py-1 pr-3.5 pl-1.5 text-left text-[#141311] shadow-[0_6px_18px_rgba(20,19,17,0.16)] transition-colors hover:border-[#C6A87C] hover:bg-white active:scale-98 data-[state=open]:border-[#C6A87C] data-[state=open]:bg-white focus:outline-none">
                  <UserAvatar
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    sizeClass="h-7 w-7"
                    iconClass="h-4 w-4"
                  />
                  <span className="hidden max-w-35 truncate text-sm font-medium text-[#141311] sm:inline">
                    {currentUser.name}
                  </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-52 rounded-2xl border border-[#C6A87C]/50 bg-white p-1.5 text-[#141311] shadow-[0_18px_45px_rgba(20,19,17,0.12)]"
                >
                  <DropdownMenuItem
                    onClick={() => navigate("/profile")}
                    className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#141311] transition-colors focus:bg-[#F3EFE6] focus:text-[#141311] data-highlighted:bg-[#F3EFE6] data-highlighted:text-[#141311]"
                  >
                    <User className="h-4 w-4 text-current" />
                    <span>Profile</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => navigate("/reset-password")}
                    className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#141311] transition-colors focus:bg-[#F3EFE6] focus:text-[#141311] data-highlighted:bg-[#F3EFE6] data-highlighted:text-[#141311]"
                  >
                    <RotateCcw className="h-4 w-4 text-current" />
                    <span>Reset password</span>
                  </DropdownMenuItem>

                  {currentUser.role === "admin" && (
                    <DropdownMenuItem
                      onClick={() => navigate("/admin")}
                      className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#141311] transition-colors focus:bg-[#F3EFE6] focus:text-[#141311] data-highlighted:bg-[#F3EFE6] data-highlighted:text-[#141311]"
                    >
                      <Shield className="h-4 w-4 text-current" />
                      <span>Admin panel</span>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="my-1 bg-[#EAE4D7]" />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#B42318] transition-colors focus:bg-[#FEF3F2] focus:text-[#B42318] data-highlighted:bg-[#FEF3F2] data-highlighted:text-[#B42318]"
                  >
                    <LogOut className="h-4 w-4 text-current" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden items-center gap-2.5 md:flex">
                <button
                  type="button"
                  onClick={handleLogin}
                  className={AUTH_BUTTON_STYLES.secondary}
                >
                  Log in
                </button>

                <button
                  type="button"
                  onClick={handleSignup}
                  className={AUTH_BUTTON_STYLES.primary}
                >
                  Sign up
                </button>
              </div>

              {/* Mobile */}
              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Open menu"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6A87C]/25 bg-[#1B1916] text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] active:scale-95"
                  >
                    <Menu className="h-5 w-5" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-60 space-y-1 rounded-2xl border-[#2E2A25] bg-[#191714] p-2.5 text-[#F4F1EA] shadow-xl"
                  >
                    {NAV_ITEMS.map((item) => {
                      const isActive =
                        pathname === "/" && activeSection === item.id;

                      return (
                        <DropdownMenuItem
                          key={item.id}
                          asChild
                          className="p-0 focus:bg-transparent focus:text-inherit data-highlighted:bg-transparent data-highlighted:text-inherit"
                        >
                          <Link
                            to={item.hash ? `${item.to}#${item.hash}` : item.to}
                            onClick={(e) => handleNavClick(e, item)}
                            className={`flex w-full cursor-pointer items-center rounded-full px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                              isActive
                                ? "bg-[#F4F1EA] text-[#141311]!"
                                : "bg-transparent text-[#F4F1EA]! hover:bg-[#F4F1EA]/15 hover:text-[#F4F1EA]!"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}

                    <DropdownMenuSeparator className="my-2 bg-[#2E2A25]" />

                    <DropdownMenuItem
                      onClick={handleLogin}
                      className="cursor-pointer justify-center rounded-full border border-[#C6A87C]/35 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase focus:bg-[#26231F] focus:text-[#F4F1EA]"
                    >
                      Log in
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={handleSignup}
                      className="mt-1.5 cursor-pointer justify-center rounded-full bg-[#F4F1EA] py-2.5 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase focus:bg-[#C6A87C] focus:text-[#141311]"
                    >
                      Sign up
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </>
          )}
        </div>
      </nav>

      <NotificationDetailModal
        notification={selectedNotification}
        onClose={() => setSelectedNotification(null)}
        onView={handleViewNotification}
      />
    </>
  );
}

export default Navbar;

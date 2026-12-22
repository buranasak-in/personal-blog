import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Bell,
  LogOut,
  Menu,
  RotateCcw,
  Shield,
  User,
  X,
} from "lucide-react";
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

const AUTH_BUTTON_STYLES = {
  secondary:
    "cursor-pointer rounded-full border border-[#aaa49d] px-8 py-2 text-sm font-medium text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-98",
  primary:
    "cursor-pointer rounded-full bg-[#2c2b27] px-8 py-2 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]",
};

const DEFAULT_NOTIFICATIONS = [
  {
    id: "n-1",
    title: "New comment on your article",
    description: "Someone left a new comment on your published post.",
    time: "5m ago",
    unread: true,
    targetPath: "/admin/articles",
  },
  {
    id: "n-2",
    title: "Profile security check passed",
    description: "Your account details and security settings look good.",
    time: "1h ago",
    unread: false,
    targetPath: "/profile",
  },
];

export function Navbar({
  currentUser,
  notifications = DEFAULT_NOTIFICATIONS,
  onLogout,
  onLoginClick,
  onSignupClick,
}) {
  const navigate = useNavigate();
  const [localReadIds, setLocalReadIds] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const unreadCount = notifications.filter(
    (item) => item.unread && !localReadIds.includes(item.id),
  ).length;

  useEffect(() => {
    if (!selectedNotification) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNotification(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedNotification]);

  const handleSelectNotification = (item) => {
    if (item.unread) {
      setLocalReadIds((prev) =>
        prev.includes(item.id) ? prev : [...prev, item.id],
      );
    }

    setNotifOpen(false);
    requestAnimationFrame(() => {
      setSelectedNotification(item);
    });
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
      <nav className="w-full border-b border-[#e5e2df] bg-[#F9F8F6]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="text-2xl font-semibold text-[#2c2b27]">
            HS<span className="text-[#8caa8b]">.</span>
          </Link>

          {currentUser ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notification Dropdown */}
              <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                <DropdownMenuTrigger
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e2df] bg-white text-[#2c2b27] transition-colors hover:bg-[#f0eeeb] active:scale-95 focus:outline-none"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#E15566]" />
                  )}
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-[calc(100vw-2rem)] max-w-xs rounded-xl border-[#e5e2df] bg-white p-1.5 shadow-md"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#7A756E]">
                      <span>Notifications</span>
                      <span>{unreadCount} unread</span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="my-1 bg-[#e5e2df]" />
                  {notifications.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-[#7A756E]">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((item) => {
                      const isUnread =
                        item.unread && !localReadIds.includes(item.id);
                      return (
                        <DropdownMenuItem
                          key={item.id}
                          onClick={() => handleSelectNotification(item)}
                          className="flex cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left"
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#2c2b27]">
                              {item.title}
                            </span>
                            {isUnread && (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E15566]" />
                            )}
                          </div>
                          <span className="text-[11px] text-[#7A756E]">
                            {item.time}
                          </span>
                        </DropdownMenuItem>
                      );
                    })
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full py-1 pr-2.5 pl-1 text-left transition-colors hover:bg-[#f0eeeb] active:scale-98 focus:outline-none">
                  <UserAvatar
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    sizeClass="h-8 w-8"
                    iconClass="h-4 w-4"
                  />
                  <span className="hidden max-w-35 truncate text-sm font-medium text-[#2c2b27] sm:inline">
                    {currentUser.name}
                  </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-52 rounded-xl border-[#e5e2df] bg-white p-1.5 shadow-md"
                >
                  <DropdownMenuItem
                    onClick={() => navigate("/profile")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#2c2b27]"
                  >
                    <User className="h-4 w-4 text-[#7A756E]" />
                    <span>Profile</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => navigate("/reset-password")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#2c2b27]"
                  >
                    <RotateCcw className="h-4 w-4 text-[#7A756E]" />
                    <span>Reset password</span>
                  </DropdownMenuItem>

                  {currentUser.role === "admin" && (
                    <DropdownMenuItem
                      onClick={() => navigate("/admin")}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#2c2b27]"
                    >
                      <Shield className="h-4 w-4 text-[#7A756E]" />
                      <span>Admin panel</span>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="my-1 bg-[#e5e2df]" />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#2c2b27]"
                  >
                    <LogOut className="h-4 w-4 text-[#7A756E]" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden items-center gap-2 md:flex">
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
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#2c2b27] transition-all duration-150 hover:bg-[#f0eeeb] active:scale-95"
                  >
                    <Menu className="h-5 w-5" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-60 rounded-2xl border-[#e5e2df] bg-white p-2.5 shadow-md"
                  >
                    <DropdownMenuItem
                      onClick={handleLogin}
                      className="cursor-pointer justify-center rounded-full border border-[#aaa49d] py-2.5 text-sm font-medium text-[#2c2b27] focus:bg-[#f0eeeb]"
                    >
                      Log in
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={handleSignup}
                      className="mt-1.5 cursor-pointer justify-center rounded-full bg-[#2c2b27] py-2.5 text-sm font-medium text-white focus:bg-[#080707] focus:text-white"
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

      {/* Notification Detail Modal */}
      {selectedNotification && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedNotification(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#e5e2df] bg-white p-6 text-[#2c2b27] shadow-xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EAE7E1] pb-3">
              <div>
                <h2 className="text-base font-semibold">
                  {selectedNotification.title}
                </h2>
                <p className="mt-0.5 text-xs text-[#7A756E]">
                  {selectedNotification.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotification(null)}
                aria-label="Close"
                className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#f0eeeb] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="py-4 text-sm leading-relaxed text-[#43403B]">
              {selectedNotification.description || selectedNotification.title}
            </p>

            <div className="flex justify-end gap-2 border-t border-[#EAE7E1] pt-3">
              {selectedNotification.targetPath && (
                <button
                  type="button"
                  onClick={() => {
                    const path = selectedNotification.targetPath;
                    setSelectedNotification(null);
                    navigate(path);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#aaa49d] px-4 py-1.5 text-sm font-medium transition hover:bg-[#f0eeeb] active:scale-98"
                >
                  <span>View</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedNotification(null)}
                className="cursor-pointer rounded-full bg-[#2c2b27] px-4 py-1.5 text-sm font-medium text-white transition hover:opacity-95 active:scale-98"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;

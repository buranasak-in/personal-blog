import { useState } from "react";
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

export function Navbar({ currentUser, onLogout, onLoginClick, onSignupClick }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDarkHero = pathname === "/";

  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const authButtonStyles = isDarkHero
    ? {
        secondary:
          "cursor-pointer rounded-full border border-[#C6A87C]/40 px-7 py-2 text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#C6A87C]/10 active:scale-98",
        primary:
          "cursor-pointer rounded-full bg-[#F4F1EA] px-7 py-2 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition-all duration-150 hover:bg-[#C6A87C] active:scale-98",
      }
    : {
        secondary:
          "cursor-pointer rounded-full border border-[#C8C3BC] px-7 py-2 text-xs font-medium tracking-[0.12em] text-[#1C1A17] uppercase transition-all duration-150 hover:bg-[#F2EFE9] active:scale-98",
        primary:
          "cursor-pointer rounded-full bg-[#141311] px-7 py-2 text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase transition-all duration-150 hover:bg-[#2C2824] active:scale-98",
      };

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
      <nav
        className={`w-full border-b transition-colors duration-300 ${
          isDarkHero
            ? "border-[#C6A87C]/20 bg-[#141311] text-[#F4F1EA]"
            : "border-[#E5E1D8] bg-[#FAF9F7] text-[#1C1A17]"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            title="L'ESSENCE JOURNAL"
            className={`font-editorial text-3xl font-semibold tracking-wide transition-opacity hover:opacity-90 ${
              isDarkHero ? "text-[#F4F1EA]" : "text-[#141311]"
            }`}
          >
            LJ<span className="text-[#C6A87C]">.</span>
          </Link>

          {currentUser ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notification Dropdown */}
              <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                <DropdownMenuTrigger
                  aria-label="Notifications"
                  className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors active:scale-95 focus:outline-none ${
                    isDarkHero
                      ? "border-[#C6A87C]/30 bg-white/5 text-[#F4F1EA] hover:bg-white/10"
                      : "border-[#E5E1D8] bg-white text-[#1C1A17] hover:bg-[#F2EFE9]"
                  }`}
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#C6A87C]" />
                  )}
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-[calc(100vw-2rem)] max-w-xs rounded-xl border-[#E5E1D8] bg-white p-1.5 shadow-md"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#7A756E]">
                      <span>Notifications</span>
                      <span>{unreadCount} unread</span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="my-1 bg-[#E5E1D8]" />
                  {notifications.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-[#7A756E]">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <DropdownMenuItem
                        key={item.id}
                        onClick={() => handleSelectNotification(item)}
                        className="flex cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#1C1A17]">
                            {item.title}
                          </span>
                          {item.unread && (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A87C]" />
                          )}
                        </div>
                        <span className="text-[11px] text-[#7A756E]">
                          {item.timeLabel || item.createdAt || item.time}
                        </span>
                      </DropdownMenuItem>
                    ))
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={`flex cursor-pointer items-center gap-2 rounded-full py-1 pr-2.5 pl-1 text-left transition-colors active:scale-98 focus:outline-none ${
                    isDarkHero ? "hover:bg-white/10" : "hover:bg-[#F2EFE9]"
                  }`}
                >
                  <UserAvatar
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    sizeClass="h-8 w-8"
                    iconClass="h-4 w-4"
                  />
                  <span
                    className={`hidden max-w-35 truncate text-sm font-medium sm:inline ${
                      isDarkHero ? "text-[#F4F1EA]" : "text-[#1C1A17]"
                    }`}
                  >
                    {currentUser.name}
                  </span>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-52 rounded-xl border-[#E5E1D8] bg-white p-1.5 shadow-md"
                >
                  <DropdownMenuItem
                    onClick={() => navigate("/profile")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#1C1A17]"
                  >
                    <User className="h-4 w-4 text-[#7A756E]" />
                    <span>Profile</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => navigate("/reset-password")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#1C1A17]"
                  >
                    <RotateCcw className="h-4 w-4 text-[#7A756E]" />
                    <span>Reset password</span>
                  </DropdownMenuItem>

                  {currentUser.role === "admin" && (
                    <DropdownMenuItem
                      onClick={() => navigate("/admin")}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#1C1A17]"
                    >
                      <Shield className="h-4 w-4 text-[#7A756E]" />
                      <span>Admin panel</span>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="my-1 bg-[#E5E1D8]" />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#1C1A17]"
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
              <div className="hidden items-center gap-2.5 md:flex">
                <button
                  type="button"
                  onClick={handleLogin}
                  className={authButtonStyles.secondary}
                >
                  Log in
                </button>

                <button
                  type="button"
                  onClick={handleSignup}
                  className={authButtonStyles.primary}
                >
                  Sign up
                </button>
              </div>

              {/* Mobile */}
              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Open menu"
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-150 active:scale-95 ${
                      isDarkHero
                        ? "text-[#F4F1EA] hover:bg-white/10"
                        : "text-[#1C1A17] hover:bg-[#F2EFE9]"
                    }`}
                  >
                    <Menu className="h-5 w-5" />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-60 rounded-2xl border-[#E5E1D8] bg-white p-2.5 shadow-md"
                  >
                    <DropdownMenuItem
                      onClick={handleLogin}
                      className="cursor-pointer justify-center rounded-full border border-[#C8C3BC] py-2.5 text-xs font-medium tracking-[0.12em] text-[#1C1A17] uppercase focus:bg-[#F2EFE9]"
                    >
                      Log in
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={handleSignup}
                      className="mt-1.5 cursor-pointer justify-center rounded-full bg-[#141311] py-2.5 text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase focus:bg-[#2C2824] focus:text-[#F4F1EA]"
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

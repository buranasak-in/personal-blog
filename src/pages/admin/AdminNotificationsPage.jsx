import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Bell, CheckCheck, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { INITIAL_NOTIFICATIONS } from "@/features/admin/data/mockAdminData";

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState("all"); // "all" | "unread"
  const [selectedNotification, setSelectedNotification] = useState(null);

  const navigate = useNavigate();

  const handleViewTarget = (item) => {
    if (!item?.targetPath) return;
    setSelectedNotification(null);
    navigate(item.targetPath);
  };

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (filter === "unread") {
      return notifications.filter((item) => !item.read);
    }
    return notifications;
  }, [notifications, filter]);

  useEffect(() => {
    if (!selectedNotification) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNotification(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNotification]);

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  };

  const handleOpenNotification = (item) => {
    setSelectedNotification({ ...item, read: true });
    if (!item.read) {
      handleMarkAsRead(item.id);
    }
  };

  const handleMarkAllAsRead = () => {
    if (unreadCount === 0) return;
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
    toast.success("All notifications marked as read", {
      id: "admin-notification-toast",
    });
  };

  const handleDelete = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
    if (selectedNotification?.id === id) {
      setSelectedNotification(null);
    }
    toast.success("Notification removed", {
      id: "admin-notification-toast",
    });
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#C6A87C]/35 pb-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Workspace
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-[#6E6A63]">
            {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6A87C]/50 bg-white px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#F3EFE6] active:scale-98 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
        >
          <CheckCheck className="h-4 w-4 text-[#8F7247]" />
          <span>Mark all as read</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mb-5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors active:scale-98 ${
            filter === "all"
              ? "border border-[#C6A87C]/50 bg-[#141311] text-[#F4F1EA]"
              : "border border-[#C6A87C]/45 bg-white text-[#6E6A63] hover:border-[#9A7B4F] hover:bg-[#FAF7F1] hover:text-[#141311]"
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("unread")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors active:scale-98 ${
            filter === "unread"
              ? "border border-[#C6A87C]/50 bg-[#141311] text-[#F4F1EA]"
              : "border border-[#C6A87C]/45 bg-white text-[#6E6A63] hover:border-[#9A7B4F] hover:bg-[#FAF7F1] hover:text-[#141311]"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* List */}
      <div className="divide-y divide-[#EAE4D7] overflow-hidden rounded-2xl border border-[#C6A87C]/50 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        {visibleNotifications.length > 0 ? (
          visibleNotifications.map((item) => (
            <div
              key={item.id}
              className={`flex items-start justify-between gap-4 px-5 py-4 transition-colors ${
                item.read ? "bg-white" : "bg-[#FAF7F1]"
              }`}
            >
              <button
                type="button"
                onClick={() => handleOpenNotification(item)}
                className="flex min-w-0 flex-1 cursor-pointer items-start gap-3.5 text-left transition active:scale-98"
              >
                <span
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                    item.read
                      ? "bg-[#D6D3CD]"
                      : "bg-[#38bd69] ring-4 ring-[#16A34A]/20"
                  }`}
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`text-sm ${
                        item.read
                          ? "font-medium text-[#6E6A63]"
                          : "font-semibold text-[#141311]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <span className="text-xs text-[#8F7247]">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-[#6E6A63]">{item.description}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={`Delete ${item.title}`}
                className="cursor-pointer rounded-lg p-1.5 text-[#6E6A63] transition hover:bg-[#FEF3F2] hover:text-[#B42318] active:scale-98"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        ) : (
          <div className="px-5 py-14 text-center">
            <Bell className="mx-auto h-7 w-7 text-[#9A7B4F]/70" />
            <p className="font-editorial mt-3 text-lg font-medium text-[#141311]">
              {filter === "unread"
                ? "No unread notifications"
                : "No notifications yet"}
            </p>
            <p className="mt-1 text-xs text-[#6E6A63]">
              Activity updates from the admin panel will appear here.
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedNotification && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notification-modal-title"
          onClick={() => setSelectedNotification(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#C6A87C]/45 bg-white p-6 text-[#141311] shadow-[0_24px_60px_rgba(20,19,17,0.22)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C6A87C]/35 pb-4">
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#8F7247] uppercase">
                  Activity Detail
                </p>
                <h2
                  id="notification-modal-title"
                  className="font-editorial mt-1 text-xl font-medium text-[#141311]"
                >
                  {selectedNotification.title}
                </h2>
                <p className="mt-1 text-xs text-[#6E6A63]">
                  {selectedNotification.createdAt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNotification(null)}
                aria-label="Close notification"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6E6A63] transition hover:bg-[#F3EFE6] hover:text-[#141311] active:scale-98"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-5 text-sm leading-relaxed text-[#43403B]">
              {selectedNotification.description}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C6A87C]/35 pt-4">
              <button
                type="button"
                onClick={() => handleDelete(selectedNotification.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B42318]/40 bg-white px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#B42318] uppercase transition hover:border-[#B42318] hover:bg-[#FEF3F2] active:scale-98"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2">
                {selectedNotification.targetPath && (
                  <button
                    type="button"
                    onClick={() => handleViewTarget(selectedNotification)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A87C]/50 bg-white px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#F3EFE6] active:scale-98"
                  >
                    <span>{selectedNotification.targetLabel || "View"}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#8F7247]" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedNotification(null)}
                  className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-6 py-2 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

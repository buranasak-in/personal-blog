import { useMemo, useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";

const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "New draft article created",
    description: "A new article was saved as draft and is waiting for review.",
    createdAt: "2 hours ago",
    read: false,
  },
  {
    id: "notif-2",
    title: "Category updated",
    description: "Articles linked to the renamed category were synced.",
    createdAt: "Yesterday",
    read: false,
  },
  {
    id: "notif-3",
    title: "Admin profile saved",
    description: "Profile details and avatar were updated successfully.",
    createdAt: "3 days ago",
    read: true,
  },
];

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState("all"); // "all" | "unread"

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

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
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
    toast.success("Notification removed", {
      id: "admin-notification-toast",
    });
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-8 sm:px-10">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE7E1] pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-[#26231E]">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-[#7A756E]">
            {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C8C3BC] bg-white px-5 py-2 text-sm font-medium text-[#26231E] transition hover:bg-[#F5F3EF] active:scale-98 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
        >
          <CheckCheck className="h-4 w-4" />
          <span>Mark all as read</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mb-5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors active:scale-98 ${
            filter === "all"
              ? "bg-[#26231E] text-white"
              : "bg-white text-[#6E6961] border border-[#E5E2DF] hover:bg-[#F5F3EF]"
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("unread")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors active:scale-98 ${
            filter === "unread"
              ? "bg-[#26231E] text-white"
              : "bg-white text-[#6E6961] border border-[#E5E2DF] hover:bg-[#F5F3EF]"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* List */}
      <div className="divide-y divide-[#EFECE6] overflow-hidden rounded-xl border border-[#E5E2DF] bg-white">
        {visibleNotifications.length > 0 ? (
          visibleNotifications.map((item) => (
            <div
              key={item.id}
              className={`flex items-start justify-between gap-4 px-5 py-4 transition-colors ${
                item.read ? "bg-white" : "bg-[#FAF8F4]"
              }`}
            >
              <button
                type="button"
                onClick={() => handleMarkAsRead(item.id)}
                className="flex flex-1 cursor-pointer items-start gap-3.5 text-left transition active:scale-98"
              >
                <span
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                    item.read ? "bg-[#D8D5D0]" : "bg-[#26231E]"
                  }`}
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`text-sm ${
                        item.read
                          ? "font-medium text-[#5A554F]"
                          : "font-semibold text-[#26231E]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <span className="text-xs text-[#8E8981]">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="text-sm text-[#7A756E]">{item.description}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={`Delete ${item.title}`}
                className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#FEF3F2] hover:text-[#B42318] active:scale-98"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        ) : (
          <div className="px-5 py-12 text-center">
            <Bell className="mx-auto h-7 w-7 text-[#A6A199]" />
            <p className="mt-3 text-sm font-medium text-[#26231E]">
              {filter === "unread"
                ? "No unread notifications"
                : "No notifications yet"}
            </p>
            <p className="mt-1 text-xs text-[#7A756E]">
              Activity updates from the admin panel will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

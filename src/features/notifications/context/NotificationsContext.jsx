import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DEFAULT_NOTIFICATIONS } from "@/features/notifications/data/mockNotifications";

const NotificationsContext = createContext(null);

function normalizeNotification(item) {
  const isUnread =
    typeof item.read === "boolean" ? !item.read : Boolean(item.unread);

  return {
    ...item,
    read: !isUnread,
    unread: isUnread,
    timeLabel: item.createdAt ?? item.time ?? "",
    targetLabel: item.targetLabel ?? "View",
  };
}

export function NotificationsProvider({
  children,
  initialItems = DEFAULT_NOTIFICATIONS,
}) {
  const [notifications, setNotifications] = useState(() =>
    initialItems.map(normalizeNotification),
  );

  const markAsRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true, unread: false } : item,
      ),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true, unread: false })),
    );
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      removeNotification,
    }),
    [notifications, unreadCount, markAsRead, markAllAsRead, removeNotification],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used within NotificationsProvider",
    );
  }
  return ctx;
}

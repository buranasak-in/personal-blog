import { ArrowUpRight, X } from "lucide-react";
import { useDialogLock } from "@/hooks/useDialogLock";

export function NotificationDetailModal({ notification, onClose, onView }) {
  useDialogLock(Boolean(notification), onClose);

  if (!notification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#e5e2df] bg-white p-6 text-[#2c2b27] shadow-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#EAE7E1] pb-3">
          <div>
            <h2 className="text-base font-semibold">{notification.title}</h2>
            <p className="mt-0.5 text-xs text-[#7A756E]">
              {notification.timeLabel ||
                notification.createdAt ||
                notification.time}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-lg p-1.5 text-[#7A756E] transition hover:bg-[#f0eeeb] active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="py-4 text-sm leading-relaxed text-[#43403B]">
          {notification.description || notification.title}
        </p>

        <div className="flex justify-end gap-2 border-t border-[#EAE7E1] pt-3">
          {notification.targetPath && (
            <button
              type="button"
              onClick={() => onView?.(notification)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#aaa49d] px-4 py-1.5 text-sm font-medium transition hover:bg-[#f0eeeb] active:scale-98"
            >
              <span>{notification.targetLabel || "View"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-[#2c2b27] px-4 py-1.5 text-sm font-medium text-white transition hover:opacity-95 active:scale-98"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

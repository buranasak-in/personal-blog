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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#C6A87C]/50 bg-white p-6 text-[#141311] shadow-[0_24px_60px_rgba(20,19,17,0.28)]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#EAE4D7] pb-3.5">
          <div className="min-w-0">
            <h2 className="font-editorial text-xl font-medium text-[#141311]">
              {notification.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#6E6A63]">
              {notification.timeLabel ||
                notification.createdAt ||
                notification.time}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 cursor-pointer rounded-full p-1.5 text-[#6E6A63] transition-colors hover:bg-[#F3EFE6] hover:text-[#141311] active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="py-4 text-sm leading-relaxed text-[#43403B]">
          {notification.description || notification.title}
        </p>

        <div className="flex justify-end gap-2.5 border-t border-[#EAE4D7] pt-4">
          {notification.targetPath && (
            <button
              type="button"
              onClick={() => onView?.(notification)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A87C]/55 bg-[#FAF9F7] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#141311] uppercase transition-colors hover:border-[#9A7B4F] hover:bg-[#F3EFE6] active:scale-98"
            >
              <span>{notification.targetLabel || "View"}</span>
              <ArrowUpRight className="h-4 w-4 text-current" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

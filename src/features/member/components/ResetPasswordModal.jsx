import { X } from "lucide-react";
import { useDialogLock } from "@/hooks/useDialogLock";

export function ResetPasswordModal({
  open,
  isSubmitting,
  onCancel,
  onConfirm,
}) {
  useDialogLock(open, onCancel, { disabled: isSubmitting });

  if (!open) return null;

  return (
    <div
      onClick={() => {
        if (!isSubmitting) onCancel?.();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 px-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#C6A87C]/50 bg-white px-6 py-8 text-center shadow-[0_24px_60px_rgba(20,19,17,0.28)] sm:px-10"
      >
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          aria-label="Close modal"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#6E6A63] transition-colors hover:bg-[#F3EFE6] hover:text-[#141311] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
          Security Confirmation
        </p>
        <h2
          id="reset-modal-title"
          className="font-editorial mt-1.5 text-2xl font-medium text-[#141311]"
        >
          Reset password
        </h2>
        <p className="mt-2 text-sm text-[#6E6A63]">
          Do you want to reset your password?
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-8 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition-colors hover:border-[#9A7B4F] hover:bg-[#F3EFE6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Resetting..." : "Reset"}
          </button>
        </div>
      </div>
    </div>
  );
}

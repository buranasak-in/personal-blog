import { X } from "lucide-react";

export function ResetPasswordModal({
  open,
  isSubmitting,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white px-6 py-8 text-center shadow-xl sm:px-10">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close modal"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#7A756E] hover:bg-[#F3F1ED] hover:text-[#26231E]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 id="reset-modal-title" className="text-xl font-bold text-[#26231E]">
          Reset password
        </h2>
        <p className="mt-2 text-sm text-[#7A756E]">
          Do you want to reset your password?
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="cursor-pointer rounded-full border border-[#26231E] bg-white px-8 py-2.5 text-sm font-medium text-[#26231E] hover:bg-[#F7F5F2]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="cursor-pointer rounded-full bg-[#26231E] px-8 py-2.5 text-sm font-medium text-white hover:opacity-95 disabled:opacity-60"
          >
            {isSubmitting ? "Resetting..." : "Reset"}
          </button>
        </div>
      </div>
    </div>
  );
}

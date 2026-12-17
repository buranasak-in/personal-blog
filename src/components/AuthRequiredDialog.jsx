import { X } from "lucide-react";

const PRIMARY_BTN_CLASS =
  "bg-[#2c2b27] transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]";

export function AuthRequiredDialog({ isOpen, onClose, onLoginClick, onCreateAccountClick }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white px-8 py-10 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#26231E] transition-colors hover:bg-[#F3F2EF]"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="mx-auto max-w-[240px] text-2xl font-bold leading-snug text-[#1E1D1B]">
          Create an account to continue
        </h2>

        <button
          type="button"
          onClick={onCreateAccountClick ?? onClose}
          className={`mt-7 inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-3 text-sm font-medium text-white ${PRIMARY_BTN_CLASS}`}
        >
          Create account
        </button>

        <p className="mt-5 text-xs text-[#6E6A63]">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLoginClick ?? onClose}
            className="cursor-pointer font-semibold text-[#1E1D1B] underline underline-offset-2"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthRequiredDialog;
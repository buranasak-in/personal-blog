import { X } from "lucide-react";

const PRIMARY_BTN_CLASS =
  "border border-[#C6A87C]/50 bg-[#141311] text-[#F4F1EA] transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98";

export function AuthRequiredDialog({
  isOpen,
  onClose,
  onLoginClick,
  onCreateAccountClick,
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-required-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 px-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#C6A87C]/50 bg-white px-8 py-10 text-center text-[#141311] shadow-[0_24px_60px_rgba(20,19,17,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6E6A63] transition-colors hover:bg-[#F3EFE6] hover:text-[#141311] active:scale-95"
        >
          <X className="h-5 w-5 text-current" />
        </button>

        <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
          Member Access
        </p>

        <h2
          id="auth-required-title"
          className="font-editorial mx-auto mt-1.5 max-w-64 text-2xl leading-snug font-medium text-[#141311]"
        >
          Create an account to continue
        </h2>

        <button
          type="button"
          onClick={onCreateAccountClick ?? onClose}
          className={`mt-7 inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-3 text-xs font-medium tracking-[0.14em] uppercase ${PRIMARY_BTN_CLASS}`}
        >
          Create account
        </button>

        <p className="mt-5 text-xs text-[#6E6A63]">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLoginClick ?? onClose}
            className="cursor-pointer font-semibold text-[#8F7247] underline decoration-[#C6A87C]/70 underline-offset-4 transition-colors hover:text-[#141311]"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthRequiredDialog;

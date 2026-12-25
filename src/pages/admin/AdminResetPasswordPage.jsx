import { useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const MIN_PASSWORD_LENGTH = 8;

export default function AdminResetPasswordPage({ user, onResetPassword }) {
  const isSubmittingRef = useRef(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [errors, setErrors] = useState({});

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const nextErrors = {};
    const trimmedCurrent = currentPassword.trim();
    const trimmedNew = newPassword.trim();
    const trimmedConfirm = confirmPassword.trim();

    if (!trimmedCurrent) {
      nextErrors.currentPassword = "Please enter your current password.";
    } else if (user?.password && trimmedCurrent !== user.password) {
      nextErrors.currentPassword = "Current password is incorrect.";
    }

    if (!trimmedNew) {
      nextErrors.newPassword = "Please enter a new password.";
    } else if (trimmedNew.length < MIN_PASSWORD_LENGTH) {
      nextErrors.newPassword = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (user?.password && trimmedNew === user.password) {
      nextErrors.newPassword =
        "New password must be different from the current password.";
    }

    if (!trimmedConfirm) {
      nextErrors.confirmPassword = "Please confirm your new password.";
    } else if (trimmedNew !== trimmedConfirm) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    isSubmittingRef.current = true;
    try {
      setErrors({});
      onResetPassword?.(trimmedNew);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      toast.success("Password updated", {
        id: "admin-reset-password-toast",
        description: "Your admin password has been changed.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const inputType = showPasswords ? "text" : "password";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10"
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#C6A87C]/35 pb-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
            Editorial Workspace
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
            Reset password
          </h1>
          <p className="mt-1 text-sm text-[#6E6A63]">
            Update your admin account password
          </p>
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
        >
          Reset password
        </button>
      </div>

      <div className="max-w-lg space-y-5 rounded-2xl border border-[#C6A87C]/50 bg-white p-6 shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-8">
        <div className="space-y-1.5">
          <label
            htmlFor="admin-current-password"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Current password
          </label>
          <Input
            id="admin-current-password"
            type={inputType}
            value={currentPassword}
            aria-invalid={Boolean(errors.currentPassword)}
            onChange={(e) => {
              setCurrentPassword(e.target.value);
              clearFieldError("currentPassword");
            }}
            autoComplete="current-password"
            className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
              errors.currentPassword
                ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
                : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
            }`}
          />
          {errors.currentPassword && (
            <p className="text-xs text-[#E15566]">{errors.currentPassword}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-new-password"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            New password
          </label>
          <Input
            id="admin-new-password"
            type={inputType}
            value={newPassword}
            aria-invalid={Boolean(errors.newPassword)}
            onChange={(e) => {
              setNewPassword(e.target.value);
              clearFieldError("newPassword");
            }}
            autoComplete="new-password"
            className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
              errors.newPassword
                ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
                : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
            }`}
          />
          {errors.newPassword ? (
            <p className="text-xs text-[#E15566]">{errors.newPassword}</p>
          ) : (
            <p className="text-xs text-[#8F7247]">
              At least {MIN_PASSWORD_LENGTH} characters.
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-confirm-password"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Confirm new password
          </label>
          <Input
            id="admin-confirm-password"
            type={inputType}
            value={confirmPassword}
            aria-invalid={Boolean(errors.confirmPassword)}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearFieldError("confirmPassword");
            }}
            autoComplete="new-password"
            className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
              errors.confirmPassword
                ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
                : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
            }`}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-[#E15566]">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowPasswords((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 pt-1 text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase transition hover:text-[#141311] active:scale-98"
        >
          {showPasswords ? (
            <>
              <EyeOff className="h-4 w-4 text-[#8F7247]" />
              <span>Hide passwords</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4 text-[#8F7247]" />
              <span>Show passwords</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

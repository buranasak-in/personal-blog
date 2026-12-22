import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const MIN_PASSWORD_LENGTH = 8;

export default function AdminResetPasswordPage({ user, onResetPassword }) {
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

    setErrors({});
    onResetPassword?.(trimmedNew);

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    toast.success("Password updated", {
      id: "admin-reset-password-toast",
      description: "Your admin password has been changed.",
    });
  };

  const inputType = showPasswords ? "text" : "password";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-4xl px-6 py-8 sm:px-10"
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between border-b border-[#EAE7E1] pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-[#26231E]">
            Reset password
          </h1>
          <p className="mt-1 text-sm text-[#7A756E]">
            Update your admin account password
          </p>
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#26231E] px-8 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
        >
          Reset password
        </button>
      </div>

      <div className="max-w-md space-y-5">
        <div className="space-y-1.5">
          <label
            htmlFor="admin-current-password"
            className="block text-sm text-[#7A756E]"
          >
            Current password
          </label>
          <Input
            id="admin-current-password"
            type={inputType}
            value={currentPassword}
            onChange={(e) => {
              setCurrentPassword(e.target.value);
              clearFieldError("currentPassword");
            }}
            autoComplete="current-password"
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
          {errors.currentPassword && (
            <p className="text-xs text-[#E15566]">{errors.currentPassword}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-new-password"
            className="block text-sm text-[#7A756E]"
          >
            New password
          </label>
          <Input
            id="admin-new-password"
            type={inputType}
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              clearFieldError("newPassword");
            }}
            autoComplete="new-password"
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
          {errors.newPassword ? (
            <p className="text-xs text-[#E15566]">{errors.newPassword}</p>
          ) : (
            <p className="text-xs text-[#8E8981]">
              At least {MIN_PASSWORD_LENGTH} characters.
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-confirm-password"
            className="block text-sm text-[#7A756E]"
          >
            Confirm new password
          </label>
          <Input
            id="admin-confirm-password"
            type={inputType}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearFieldError("confirmPassword");
            }}
            autoComplete="new-password"
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
          {errors.confirmPassword && (
            <p className="text-xs text-[#E15566]">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowPasswords((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#5A554F] transition hover:text-[#26231E] active:scale-98"
        >
          {showPasswords ? (
            <>
              <EyeOff className="h-4 w-4" />
              <span>Hide passwords</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              <span>Show passwords</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

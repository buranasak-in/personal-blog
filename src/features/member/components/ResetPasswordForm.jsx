import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { ResetPasswordModal } from "./ResetPasswordModal";

const INITIAL_FORM = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function ResetPasswordForm({ user, onResetPassword }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleOpenModal = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.currentPassword) {
      nextErrors.currentPassword = "Please enter your current password.";
    } else if (user?.password && form.currentPassword !== user.password) {
      nextErrors.currentPassword = "Current password is incorrect.";
    }

    if (!form.newPassword) {
      nextErrors.newPassword = "Please enter a new password.";
    } else if (form.newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters.";
    }

    if (form.confirmPassword !== form.newPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsModalOpen(true);
  };

  const handleConfirmReset = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onResetPassword?.(form.newPassword);
      setIsSubmitting(false);
      setIsModalOpen(false);
      setForm(INITIAL_FORM);
      toast.success("Password updated successfully");
    }, 200);
  };

  return (
    <>
      <form
        onSubmit={handleOpenModal}
        noValidate
        className="max-w-lg space-y-5"
      >
        {[
          {
            key: "currentPassword",
            label: "Current password",
            placeholder: "Current password",
          },
          {
            key: "newPassword",
            label: "New password",
            placeholder: "New password",
          },
          {
            key: "confirmPassword",
            label: "Confirm new password",
            placeholder: "Confirm new password",
          },
        ].map(({ key, label, placeholder }) => (
          <div key={key} className="space-y-1.5">
            <label htmlFor={key} className="block text-sm text-[#7A756E]">
              {label}
            </label>
            <Input
              id={key}
              type="password"
              placeholder={placeholder}
              value={form[key]}
              onChange={handleChange(key)}
              className={`h-11 rounded-lg bg-white text-[#26231E] ${
                errors[key] ? "border-[#E15566]" : "border-[#D8D5D0]"
              }`}
            />
            {errors[key] && (
              <p className="text-xs text-[#E15566]">{errors[key]}</p>
            )}
          </div>
        ))}

        <div className="pt-2">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-[#26231E] px-8 py-3 text-sm font-medium text-white hover:opacity-95 sm:w-auto"
          >
            Reset password
          </button>
        </div>
      </form>

      <ResetPasswordModal
        open={isModalOpen}
        isSubmitting={isSubmitting}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </>
  );
}

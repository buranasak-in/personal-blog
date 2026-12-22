import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { ResetPasswordModal } from "./ResetPasswordModal";
import {
  PASSWORD_FIELDS,
  validateResetPasswordForm,
} from "../utils/memberValidation";
import { showMemberSuccessToast } from "../utils/memberToast";

const INITIAL_FORM = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const RESET_TOAST_ID = "reset-password-toast";

export function ResetPasswordForm({ user, onResetPassword }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleOpenModal = (event) => {
    event.preventDefault();
    const nextErrors = validateResetPasswordForm(form, user?.password);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsModalOpen(true);
  };

  const handleConfirmReset = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    timeoutRef.current = setTimeout(() => {
      onResetPassword?.(form.newPassword);
      setIsSubmitting(false);
      setIsModalOpen(false);
      setForm(INITIAL_FORM);
      setErrors({});

      showMemberSuccessToast({
        id: RESET_TOAST_ID,
        title: "Password updated",
        description: "Your password has been changed successfully",
      });
    }, 200);
  };

  return (
    <>
      <form
        onSubmit={handleOpenModal}
        noValidate
        className="w-full max-w-lg min-w-0 space-y-5"
      >
        {PASSWORD_FIELDS.map(({ key, label, placeholder, autoComplete }) => (
          <div key={key} className="min-w-0 space-y-1.5">
            <label htmlFor={key} className="block text-sm text-[#7A756E]">
              {label}
            </label>
            <Input
              id={key}
              type="password"
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={form[key]}
              onChange={handleChange(key)}
              aria-invalid={Boolean(errors[key])}
              className={`h-11 w-full rounded-lg bg-white text-[#26231E] ${
                errors[key] ? "border-[#E15566]" : "border-[#D8D5D0]"
              }`}
            />
            {errors[key] && (
              <p role="alert" className="text-xs text-[#E15566]">
                {errors[key]}
              </p>
            )}
          </div>
        ))}

        <div className="pt-2">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-[#26231E] px-8 py-3 text-sm font-medium text-white transition-opacity hover:opacity-95 active:scale-98 sm:w-auto"
          >
            Reset password
          </button>
        </div>
      </form>

      <ResetPasswordModal
        open={isModalOpen}
        isSubmitting={isSubmitting}
        onCancel={() => {
          if (!isSubmitting) setIsModalOpen(false);
        }}
        onConfirm={handleConfirmReset}
      />
    </>
  );
}

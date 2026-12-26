import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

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

export function ResetPasswordForm({
  user,
  onResetPassword,
  formId,
  hideSubmitButton = false,
  showToast = true,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPasswords, setShowPasswords] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeoutRef = useRef(null);
  const isSubmittingRef = useRef(false);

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
    if (isSubmittingRef.current) return;

    const nextErrors = validateResetPasswordForm(form, user?.password);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsModalOpen(true);
  };

  const handleConfirmReset = () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    timeoutRef.current = setTimeout(() => {
      try {
        onResetPassword?.(form.newPassword);
        setIsModalOpen(false);
        setForm(INITIAL_FORM);
        setErrors({});

        if (showToast) {
          showMemberSuccessToast({
            id: RESET_TOAST_ID,
            title: "Password updated",
            description: "Your password has been changed successfully",
          });
        }
      } finally {
        setIsSubmitting(false);
        isSubmittingRef.current = false;
      }
    }, 200);
  };

  const inputType = showPasswords ? "text" : "password";

  return (
    <>
      <form
        id={formId}
        onSubmit={handleOpenModal}
        noValidate
        className="w-full max-w-lg min-w-0 space-y-5"
      >
        {PASSWORD_FIELDS.map(({ key, label, placeholder, autoComplete }) => (
          <div key={key} className="min-w-0 space-y-1.5">
            <label
              htmlFor={key}
              className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
            >
              {label}
            </label>
            <Input
              id={key}
              type={inputType}
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={form[key]}
              onChange={handleChange(key)}
              aria-invalid={Boolean(errors[key])}
              className={`h-11 w-full rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors placeholder:text-[#A39E96] ${
                errors[key]
                  ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
                  : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
              }`}
            />
            {errors[key] && (
              <p role="alert" className="text-xs text-[#E15566]">
                {errors[key]}
              </p>
            )}
          </div>
        ))}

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

        {!hideSubmitButton && (
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-3 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              Reset password
            </button>
          </div>
        )}
      </form>

      <ResetPasswordModal
        open={isModalOpen}
        isSubmitting={isSubmitting}
        onCancel={() => {
          if (!isSubmittingRef.current) setIsModalOpen(false);
        }}
        onConfirm={handleConfirmReset}
      />
    </>
  );
}

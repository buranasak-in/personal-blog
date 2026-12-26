import { useRef } from "react";
import { showAppToast } from "@/lib/appToast";
import { useAuth } from "@/context/useAuth";
import { ResetPasswordForm } from "@/features/member/components/ResetPasswordForm";

const ADMIN_RESET_FORM_ID = "admin-reset-password-form";

export default function AdminResetPasswordPage() {
  const { currentUser, resetPassword } = useAuth();
  const isSubmittingRef = useRef(false);

  if (!currentUser) return null;

  const handleReset = (newPassword) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    try {
      resetPassword(newPassword);
      resetPassword(newPassword);
      showAppToast({
        id: "admin-reset-password-toast",
        variant: "success",
        title: "Password updated",
        description: "Your admin password has been changed.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10">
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
          form={ADMIN_RESET_FORM_ID}
          className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F1EA] uppercase transition hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
        >
          Reset password
        </button>
      </div>

      <div className="max-w-lg rounded-2xl border border-[#C6A87C]/50 bg-white p-6 shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-8">
        <ResetPasswordForm
          formId={ADMIN_RESET_FORM_ID}
          user={currentUser}
          onResetPassword={handleReset}
          hideSubmitButton
          showToast={false}
        />
      </div>
    </section>
  );
}

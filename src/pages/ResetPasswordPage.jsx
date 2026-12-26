import { useAuth } from "@/context/AuthContext";
import { MemberLayout } from "@/features/member/components/MemberLayout";
import { ResetPasswordForm } from "@/features/member/components/ResetPasswordForm";

export default function ResetPasswordPage() {
  const { currentUser, resetPassword } = useAuth();

  if (!currentUser) return null;

  return (
    <MemberLayout user={currentUser} pageTitle="Reset password">
      <ResetPasswordForm user={currentUser} onResetPassword={resetPassword} />
    </MemberLayout>
  );
}

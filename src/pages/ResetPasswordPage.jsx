import { MemberLayout } from "@/features/member/components/MemberLayout";
import { ResetPasswordForm } from "@/features/member/components/ResetPasswordForm";

export default function ResetPasswordPage({ user, onResetPassword }) {
  return (
    <MemberLayout user={user} pageTitle="Reset password">
      <ResetPasswordForm user={user} onResetPassword={onResetPassword} />
    </MemberLayout>
  );
}

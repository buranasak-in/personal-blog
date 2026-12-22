import { MemberLayout } from "@/features/member/components/MemberLayout";
import { ProfileForm } from "@/features/member/components/ProfileForm";

export default function ProfilePage({ user, onSaveProfile }) {
  return (
    <MemberLayout user={user} pageTitle="Profile">
      <ProfileForm user={user} onSaveProfile={onSaveProfile} />
    </MemberLayout>
  );
}

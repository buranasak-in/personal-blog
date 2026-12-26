import { useAuth } from "@/context/useAuth";
import { MemberLayout } from "@/features/member/components/MemberLayout";
import { ProfileForm } from "@/features/member/components/ProfileForm";

export default function ProfilePage() {
  const { currentUser, saveProfile } = useAuth();

  if (!currentUser) return null;

  return (
    <MemberLayout user={currentUser} pageTitle="Profile">
      <ProfileForm
        key={currentUser?.id ?? currentUser?.username ?? "guest"}
        user={currentUser}
        onSaveProfile={saveProfile}
      />
    </MemberLayout>
  );
}

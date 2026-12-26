import { useAuth } from "@/context/AuthContext";
import { MemberLayout } from "@/features/member/components/MemberLayout";
import { ProfileForm } from "@/features/member/components/ProfileForm";

export default function ProfilePage() {
  const { currentUser, saveProfile } = useAuth();

  if (!currentUser) return null;

  return (
    <MemberLayout user={currentUser} pageTitle="Profile">
      <ProfileForm user={currentUser} onSaveProfile={saveProfile} />
    </MemberLayout>
  );
}

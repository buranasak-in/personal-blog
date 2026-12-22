import { AdminProfileForm } from "@/features/admin/components/AdminProfileForm";
import { showMemberSuccessToast } from "@/features/member/utils/memberToast";

export default function AdminProfilePage({ user, onSaveProfile }) {
  const handleSave = (updatedFields) => {
    onSaveProfile?.(updatedFields);

    showMemberSuccessToast({
      id: "admin-profile-toast",
      title: "Saved profile",
      description: "Admin profile has been updated",
    });
  };

  return <AdminProfileForm user={user} onSaveProfile={handleSave} />;
}

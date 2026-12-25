import { useRef } from "react";
import { AdminProfileForm } from "@/features/admin/components/AdminProfileForm";
import { showMemberSuccessToast } from "@/features/member/utils/memberToast";

export default function AdminProfilePage({ user, onSaveProfile }) {
  const isSavingRef = useRef(false);

  const handleSave = (updatedFields) => {
    if (isSavingRef.current) return;
    isSavingRef.current = true;

    try {
      onSaveProfile?.(updatedFields);

      showMemberSuccessToast({
        id: "admin-profile-toast",
        title: "Saved profile",
        description: "Admin profile has been updated",
      });
    } finally {
      isSavingRef.current = false;
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10">
      <div className="rounded-2xl border border-[#C6A87C]/45 bg-white shadow-[0_18px_45px_rgba(20,19,17,0.08)]">
        <AdminProfileForm user={user} onSaveProfile={handleSave} />
      </div>
    </section>
  );
}

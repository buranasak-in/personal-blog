import { useRef } from "react";
import { useAuth } from "@/context/useAuth";
import { ProfileForm } from "@/features/member/components/ProfileForm";
import { showMemberSuccessToast } from "@/features/member/utils/memberToast";

const ADMIN_PROFILE_FORM_ID = "admin-profile-form";

export default function AdminProfilePage() {
  const { currentUser, saveProfile } = useAuth();
  const isSavingRef = useRef(false);

  const handleSave = (updatedFields) => {
    if (isSavingRef.current) return;
    isSavingRef.current = true;

    try {
      saveProfile(updatedFields);
      showMemberSuccessToast({
        id: "admin-profile-toast",
        title: "Saved profile",
        description: "Admin profile has been updated",
      });
    } finally {
      isSavingRef.current = false;
    }
  };

  if (!currentUser) return null;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10">
      <div className="rounded-2xl border border-[#C6A87C]/45 bg-white p-6 shadow-[0_18px_45px_rgba(20,19,17,0.08)] sm:p-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#C6A87C]/35 pb-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
              Editorial Workspace
            </p>
            <h1 className="font-editorial mt-1 text-2xl font-medium tracking-tight text-[#141311] sm:text-3xl">
              Profile
            </h1>
          </div>
          <button
            type="submit"
            form={ADMIN_PROFILE_FORM_ID}
            className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
          >
            Save
          </button>
        </div>

        <ProfileForm
          formId={ADMIN_PROFILE_FORM_ID}
          key={currentUser?.id ?? currentUser?.username ?? "guest"}
          user={currentUser}
          onSaveProfile={handleSave}
          showBio
          showToast={false}
          hideSubmitButton
          className="max-w-2xl space-y-6"
        />
      </div>
    </section>
  );
}

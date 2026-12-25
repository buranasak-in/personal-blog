import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { UserAvatar } from "./UserAvatar";
import {
  validateAvatarFile,
  validateProfileForm,
} from "../utils/memberValidation";
import { showMemberSuccessToast } from "../utils/memberToast";

const PROFILE_TOAST_ID = "profile-save-toast";

export function ProfileForm({ user, onSaveProfile }) {
  const fileInputRef = useRef(null);
  const saveTimerRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const [name, setName] = useState(user?.name || "");
  const [username, setUsername] = useState(user?.username || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setUsername(user?.username || "");
    setAvatarUrl(user?.avatarUrl || "");
    setErrors({});
  }, [user]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const avatarError = validateAvatarFile(file);
    if (avatarError) {
      setErrors((prev) => ({ ...prev, avatar: avatarError }));
      event.target.value = "";
      return;
    }

    setErrors((prev) => ({ ...prev, avatar: undefined }));
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl("");
    setErrors((prev) => ({ ...prev, avatar: undefined }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const nextErrors = validateProfileForm({ name, username });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    isSubmittingRef.current = true;
    setIsSaving(true);

    saveTimerRef.current = setTimeout(() => {
      try {
        onSaveProfile?.({
          name: name.trim(),
          username: username.trim(),
          avatarUrl,
        });

        showMemberSuccessToast({
          id: PROFILE_TOAST_ID,
          title: "Saved profile",
          description: "Your profile has been successfully updated",
        });
      } finally {
        setIsSaving(false);
        isSubmittingRef.current = false;
      }
    }, 200);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-6">
      {/* Avatar upload */}
      <div className="flex flex-col items-start gap-4 border-b border-[#C6A87C]/35 pb-6 sm:flex-row sm:items-center sm:gap-6">
        <UserAvatar
          src={avatarUrl}
          alt={name || "Profile picture"}
          sizeClass="h-24 w-24 sm:h-28 sm:w-28"
          iconClass="h-11 w-11"
        />
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition-colors hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
            >
              Upload profile picture
            </button>
            {avatarUrl && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                className="cursor-pointer rounded-full px-3 py-2 text-xs text-[#6E6A63] underline decoration-[#C6A87C]/60 underline-offset-4 transition-colors hover:text-[#141311]"
              >
                Remove
              </button>
            )}
          </div>
          {errors.avatar && (
            <p className="text-xs text-[#E15566]">{errors.avatar}</p>
          )}
        </div>
      </div>

      {/* Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="profile-name"
          className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
        >
          Name
        </label>
        <Input
          id="profile-name"
          value={name}
          aria-invalid={Boolean(errors.name)}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
            errors.name
              ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
              : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
          }`}
        />
        {errors.name && <p className="text-xs text-[#E15566]">{errors.name}</p>}
      </div>

      {/* Username */}
      <div className="space-y-1.5">
        <label
          htmlFor="profile-username"
          className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
        >
          Username
        </label>
        <Input
          id="profile-username"
          value={username}
          aria-invalid={Boolean(errors.username)}
          onChange={(e) => {
            setUsername(e.target.value);
            if (errors.username)
              setErrors((p) => ({ ...p, username: undefined }));
          }}
          className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
            errors.username
              ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
              : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
          }`}
        />
        {errors.username && (
          <p className="text-xs text-[#E15566]">{errors.username}</p>
        )}
      </div>

      {/* Email (read-only) */}
      <div className="space-y-1.5">
        <label
          htmlFor="profile-email"
          className="block text-xs font-medium tracking-[0.12em] text-[#8F8A82] uppercase"
        >
          Email
        </label>
        <Input
          id="profile-email"
          value={user?.email || ""}
          disabled
          className="h-11 cursor-not-allowed rounded-xl border-[#C6A87C]/25 bg-[#FAF9F7] px-3.5 text-sm text-[#8F8A82]"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSaving}
          className="w-full cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-10 py-3 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}

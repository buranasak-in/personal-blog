import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "./UserAvatar";

const PROFILE_TOAST_ID = "profile-save-toast";

export function ProfileForm({ user, onSaveProfile }) {
  const fileInputRef = useRef(null);
  const [name, setName] = useState(user?.name || "");
  const [username, setUsername] = useState(user?.username || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setUsername(user?.username || "");
    setAvatarUrl(user?.avatarUrl || "");
  }, [user]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        avatar: "Please select an image file.",
      }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        avatar: "Image must be 2MB or smaller.",
      }));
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

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!username.trim()) nextErrors.username = "Please enter a username.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      onSaveProfile?.({
        name: name.trim(),
        username: username.trim(),
        avatarUrl,
      });
      setIsSaving(false);

      toast.custom(
        (id) => (
          <div className="flex w-[calc(100vw-2rem)] max-w-md items-start justify-between gap-3 rounded-xl bg-[#12B76A] px-5 py-4 text-white shadow-lg">
            <div>
              <p className="text-sm font-semibold">Saved profile</p>
              <p className="mt-0.5 text-xs text-white/90">
                Your profile has been successfully updated
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(id)}
              aria-label="Close notification"
              className="cursor-pointer text-sm leading-none text-white/80 hover:text-white"
            >
              ✕
            </button>
          </div>
        ),
        { id: PROFILE_TOAST_ID, duration: 3500 },
      );
    }, 200);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-6">
      {/* Avatar upload */}
      <div className="flex flex-col items-start gap-4 border-b border-[#DEDAD3] pb-6 sm:flex-row sm:items-center sm:gap-6">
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
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-full border border-[#7A756E] bg-white px-6 py-2.5 text-sm font-medium text-[#26231E] transition-colors hover:bg-[#F7F5F2]"
            >
              Upload profile picture
            </button>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => setAvatarUrl("")}
                className="cursor-pointer rounded-full px-3 py-2 text-xs text-[#7A756E] underline hover:text-[#26231E]"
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
        <label htmlFor="profile-name" className="block text-sm text-[#7A756E]">
          Name
        </label>
        <Input
          id="profile-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          className="h-11 rounded-lg border-[#D8D5D0] bg-white text-[#26231E]"
        />
        {errors.name && <p className="text-xs text-[#E15566]">{errors.name}</p>}
      </div>

      {/* Username */}
      <div className="space-y-1.5">
        <label
          htmlFor="profile-username"
          className="block text-sm text-[#7A756E]"
        >
          Username
        </label>
        <Input
          id="profile-username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (errors.username)
              setErrors((p) => ({ ...p, username: undefined }));
          }}
          className="h-11 rounded-lg border-[#D8D5D0] bg-white text-[#26231E]"
        />
        {errors.username && (
          <p className="text-xs text-[#E15566]">{errors.username}</p>
        )}
      </div>

      {/* Email (read-only) */}
      <div className="space-y-1.5">
        <label htmlFor="profile-email" className="block text-sm text-[#A39E96]">
          Email
        </label>
        <Input
          id="profile-email"
          value={user?.email || ""}
          disabled
          className="h-11 cursor-not-allowed rounded-lg border-transparent bg-transparent px-0 text-[#A39E96]"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSaving}
          className="w-full cursor-pointer rounded-full bg-[#26231E] px-10 py-3 text-sm font-medium text-white transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto"
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}

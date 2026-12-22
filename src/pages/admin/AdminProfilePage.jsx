import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/features/member/components/UserAvatar";
import {
  validateAvatarFile,
  validateProfileForm,
} from "@/features/member/utils/memberValidation";
import { showMemberSuccessToast } from "@/features/member/utils/memberToast";

const BIO_MAX_LENGTH = 120;

export default function AdminProfilePage({ user, onSaveProfile }) {
  const fileInputRef = useRef(null);
  const [name, setName] = useState(user?.name || "");
  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [avatarError, setAvatarError] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setName(user?.name || "");
    setUsername(user?.username || "");
    setBio(user?.bio || "");
    setAvatarUrl(user?.avatarUrl || "");
    setAvatarError("");
    setErrors({});
  }, [user]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const err = validateAvatarFile(file);
    if (err) {
      setAvatarError(err);
      return;
    }

    setAvatarError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();

    const nextErrors = validateProfileForm({ name, username });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSaveProfile?.({
      name: name.trim(),
      username: username.trim(),
      bio: bio.slice(0, BIO_MAX_LENGTH),
      avatarUrl,
    });

    showMemberSuccessToast({
      id: "admin-profile-toast",
      title: "Saved profile",
      description: "Admin profile has been updated",
    });
  };

  return (
    <form
      onSubmit={handleSave}
      noValidate
      className="mx-auto max-w-4xl px-6 py-8 sm:px-10"
    >
      <div className="mb-8 flex items-center justify-between border-b border-[#EAE7E1] pb-5">
        <h1 className="text-2xl font-semibold text-[#26231E]">Profile</h1>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#26231E] px-8 py-2.5 text-sm font-medium text-white transition hover:opacity-90 active:scale-98"
        >
          Save
        </button>
      </div>

      <div className="max-w-xl space-y-6">
        <div className="flex flex-wrap items-center gap-5 border-b border-[#EAE7E1] pb-7">
          <UserAvatar
            src={avatarUrl}
            alt={name || "Admin avatar"}
            sizeClass="h-24 w-24"
            iconClass="h-10 w-10"
          />
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-full border border-[#C8C3BC] bg-white px-6 py-2.5 text-sm font-medium text-[#26231E] transition hover:bg-[#F5F3EF] active:scale-98"
            >
              Upload profile picture
            </button>
            {avatarError && (
              <p className="mt-2 text-xs text-[#E15566]">{avatarError}</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-name"
            className="block text-sm text-[#7A756E]"
          >
            Name
          </label>
          <Input
            id="admin-profile-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name)
                setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
          {errors.name && (
            <p className="text-xs text-[#E15566]">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-username"
            className="block text-sm text-[#7A756E]"
          >
            Username
          </label>
          <Input
            id="admin-profile-username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (errors.username)
                setErrors((prev) => ({ ...prev, username: undefined }));
            }}
            className="h-11 rounded-lg border-[#D8D5D0] bg-white"
          />
          {errors.username && (
            <p className="text-xs text-[#E15566]">{errors.username}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-email"
            className="block text-sm text-[#7A756E]"
          >
            Email
          </label>
          <Input
            id="admin-profile-email"
            value={user?.email || ""}
            disabled
            className="h-11 rounded-lg border-[#E5E2DF] bg-[#F6F5F2] text-[#7A756E]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="admin-profile-bio"
              className="block text-sm text-[#7A756E]"
            >
              Bio (max {BIO_MAX_LENGTH} letters)
            </label>
            <span className="text-xs text-[#8E8981]">
              {bio.length}/{BIO_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="admin-profile-bio"
            rows={4}
            maxLength={BIO_MAX_LENGTH}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-lg border border-[#D8D5D0] bg-white p-3.5 text-sm text-[#26231E] focus:border-[#26231E] focus:outline-none"
          />
        </div>
      </div>
    </form>
  );
}

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { UserAvatar } from "@/features/member/components/UserAvatar";
import {
  validateAvatarFile,
  validateProfileForm,
} from "@/features/member/utils/memberValidation";

const BIO_MAX_LENGTH = 120;

export function AdminProfileForm({ user, onSaveProfile }) {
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
      event.target.value = "";
      return;
    }

    setAvatarError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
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
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-4xl px-4 py-8 sm:px-10 sm:py-10"
    >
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
          className="cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-8 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F4F1EA] uppercase transition-all hover:border-[#C6A87C] hover:bg-[#1C1A17] active:scale-98"
        >
          Save
        </button>
      </div>

      <div className="max-w-2xl space-y-6 rounded-2xl border border-[#C6A87C]/35 bg-[#F4F1EA] p-6 shadow-[0_20px_50px_rgba(20,19,17,0.06)] sm:p-8">
        <div className="flex min-w-0 flex-col items-start gap-4 border-b border-[#C6A87C]/35 pb-7 sm:flex-row sm:items-center sm:gap-5">
          <UserAvatar
            src={avatarUrl}
            alt={name || "Admin avatar"}
            sizeClass="h-24 w-24 shrink-0"
            iconClass="h-10 w-10"
          />
          <div className="min-w-0 space-y-2">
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
                className="max-w-full cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#FAF9F7] px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141311] uppercase transition hover:border-[#9A7B4F] hover:bg-[#EFECE6] active:scale-98"
              >
                Upload profile picture
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setAvatarUrl("");
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="cursor-pointer rounded-full px-3 py-2 text-xs text-[#6E6A63] underline decoration-[#C6A87C]/60 underline-offset-4 transition-colors hover:text-[#141311]"
                >
                  Remove
                </button>
              )}
            </div>
            {avatarError && (
              <p className="text-xs text-[#E15566]">{avatarError}</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-name"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Name
          </label>
          <Input
            id="admin-profile-name"
            value={name}
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            className={`h-11 rounded-xl bg-[#FAF9F7] px-3.5 text-sm transition-colors ${
              errors.name
                ? "border-[#E15566] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/30"
                : "border-[#C6A87C]/45 text-[#141311] focus-visible:border-[#9A7B4F] focus-visible:ring-[#C6A87C]/30"
            }`}
          />
          {errors.name && (
            <p className="text-xs text-[#E15566]">{errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-username"
            className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
          >
            Username
          </label>
          <Input
            id="admin-profile-username"
            value={username}
            aria-invalid={Boolean(errors.username)}
            onChange={(e) => {
              setUsername(e.target.value);
              if (errors.username) {
                setErrors((prev) => ({ ...prev, username: undefined }));
              }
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

        <div className="space-y-1.5">
          <label
            htmlFor="admin-profile-email"
            className="block text-xs font-medium tracking-[0.12em] text-[#8F8A82] uppercase"
          >
            Email
          </label>
          <Input
            id="admin-profile-email"
            value={user?.email || ""}
            disabled
            className="h-11 cursor-not-allowed rounded-xl border-[#C6A87C]/25 bg-[#EFECE6]/70 px-3.5 text-sm text-[#8F8A82]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="admin-profile-bio"
              className="block text-xs font-medium tracking-[0.12em] text-[#6E6A63] uppercase"
            >
              Bio (max {BIO_MAX_LENGTH} letters)
            </label>
            <span className="text-xs text-[#8F7247]">
              {bio.length}/{BIO_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="admin-profile-bio"
            rows={4}
            maxLength={BIO_MAX_LENGTH}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-xl border border-[#C6A87C]/45 bg-[#FAF9F7] p-3.5 text-sm text-[#141311] transition-colors focus:border-[#9A7B4F] focus:ring-2 focus:ring-[#C6A87C]/30 focus:outline-none"
          />
        </div>
      </div>
    </form>
  );
}

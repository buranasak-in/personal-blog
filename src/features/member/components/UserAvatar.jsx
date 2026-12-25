import { useState } from "react";
import { User } from "lucide-react";

export function UserAvatar({
  src,
  alt = "User avatar",
  sizeClass = "h-10 w-10",
  iconClass = "h-5 w-5",
  surfaceClass = "bg-[#141311] text-[#C6A87C]",
  className = "",
}) {
  const [prevSrc, setPrevSrc] = useState(src);
  const [imgError, setImgError] = useState(false);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setImgError(false);
  }

  const showImage = Boolean(src) && !imgError;

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C6A87C]/50 ring-2 ring-[#C6A87C]/20 ${surfaceClass} ${sizeClass} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="block h-full w-full object-cover"
        />
      ) : (
        <User className={iconClass} strokeWidth={1.75} />
      )}
    </div>
  );
}

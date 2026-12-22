import { useState } from "react";
import { User } from "lucide-react";

export function UserAvatar({
  src,
  alt = "User avatar",
  sizeClass = "h-10 w-10",
  iconClass = "h-5 w-5",
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#7A756E] text-white ${sizeClass}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <User className={iconClass} strokeWidth={1.75} />
      )}
    </div>
  );
}

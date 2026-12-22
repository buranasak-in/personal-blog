import { toast } from "sonner";

export function showMemberSuccessToast({ id, title, description }) {
  toast.custom(
    (toastId) => (
      <div className="flex w-[calc(100vw-2rem)] max-w-md items-start justify-between gap-3 rounded-xl bg-[#12B76A] px-5 py-4 text-white shadow-lg">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-xs text-white/90">{description}</p>
        </div>
        <button
          type="button"
          onClick={() => toast.dismiss(toastId)}
          aria-label="Close notification"
          className="cursor-pointer text-sm leading-none text-white/80 hover:text-white"
        >
          ✕
        </button>
      </div>
    ),
    { id, duration: 3500 },
  );
}
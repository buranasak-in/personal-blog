import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const VARIANT_STYLES = {
  error: {
    card: "border-[#E15566]/50 bg-gradient-to-br from-[#271C1C]/78 via-[#1E1616]/72 to-[#171212]/76 text-[#F4F1EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_50px_rgba(20,19,17,0.28)]",
    badge: "bg-[#B42318]/30 text-[#FCA5A5] ring-1 ring-[#FCA5A5]/35",
    icon: AlertCircle,
  },
  success: {
    card: "border-[#C6A87C]/55 bg-gradient-to-br from-[#24211C]/76 via-[#1B1915]/70 to-[#141311]/74 text-[#F4F1EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_20px_50px_rgba(20,19,17,0.26)]",
    badge: "bg-[#16A34A]/25 text-[#86EFAC] ring-1 ring-[#86EFAC]/35",
    icon: CheckCircle2,
  },
  info: {
    card: "border-[#C6A87C]/45 bg-gradient-to-br from-[#29251F]/74 via-[#1F1C18]/68 to-[#171512]/72 text-[#F4F1EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_50px_rgba(20,19,17,0.24)]",
    badge: "bg-[#C6A87C]/20 text-[#F2DEC0] ring-1 ring-[#C6A87C]/40",
    icon: Info,
  },
};

export function AppToastCard({
  variant = "info",
  title,
  description,
  onClose,
}) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.info;
  const Icon = style.icon;

  return (
    <div
      className={`flex w-[calc(100vw-2rem)] max-w-md items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-2xl backdrop-saturate-150 select-none ${style.card}`}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${style.badge}`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-[0.02em] text-[#F4F1EA]">
            {title}
          </p>
          {description && (
            <p className="mt-0.5 text-xs leading-relaxed text-[#DDD6CA]">
              {description}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="cursor-pointer rounded-full p-1 text-[#D2CBC0] transition-colors hover:bg-[#F4F1EA]/15 hover:text-[#F4F1EA]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
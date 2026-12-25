import { Check } from "lucide-react";

export function SignUpSuccessView({ onContinue }) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1F7A52] text-white ring-4 ring-[#C6A87C]/30 shadow-[0_12px_30px_rgba(31,122,82,0.22)]">
        <Check className="h-8 w-8 stroke-[2.5]" />
      </div>

      <p className="mt-5 text-[11px] font-medium tracking-[0.22em] text-[#8F7247] uppercase">
        Account Ready
      </p>

      <h2 className="font-editorial mt-1.5 text-2xl font-medium text-[#141311] sm:text-3xl">
        Registration success
      </h2>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-10 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#3A352E] active:scale-98"
      >
        Continue
      </button>
    </div>
  );
}

export default SignUpSuccessView;

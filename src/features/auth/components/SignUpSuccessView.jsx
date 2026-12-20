import { Check } from "lucide-react";

export function SignUpSuccessView({ onContinue }) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1F7A52] text-white">
        <Check className="h-8 w-8 stroke-[2.5]" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-[#26231E]">
        Registration success
      </h2>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 cursor-pointer rounded-full bg-[#26231E] px-10 py-3 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 active:bg-[#080707]"
      >
        Continue
      </button>
    </div>
  );
}

export default SignUpSuccessView;

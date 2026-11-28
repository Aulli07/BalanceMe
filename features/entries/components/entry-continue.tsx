import { Dispatch, SetStateAction } from "react";
import { LuArrowRight } from "react-icons/lu";

export function EntryContinue({
  setStep,
  canContinue,
  // allowBlockedContinue = false,
  onBlockedContinue,
}: {
  setStep?: Dispatch<SetStateAction<1|2|3>>, 
  canContinue: boolean;
  // allowBlockedContinue?: boolean;
  onBlockedContinue?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (canContinue) {
          setStep?.(2);
        } else {
          onBlockedContinue?.();
        }
      }}
      aria-disabled={!canContinue}
      className={`mt-auto flex w-full items-center justify-center gap-1 rounded-2xl bg-[var(--forest)] px-5 py-3 text-[16px] font-bold text-[var(--surface)] shadow-lg shadow-[var(--forest)]/15 transition-all active:scale-[.98] ${
        canContinue
          ? "hover:bg-[var(--forest-dark)]"
          : "cursor-pointer opacity-90"
      }`}
    >
      Continue
      <LuArrowRight className="size-5" aria-hidden="true" />
    </button>
  )
}
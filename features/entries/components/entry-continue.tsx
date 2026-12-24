import { LuArrowRight } from "react-icons/lu";

export function EntryContinue({
  onContinue,
}: {
  onContinue: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onContinue}
      className="mt-auto flex w-full items-center justify-center gap-1 rounded-2xl bg-[var(--forest)] px-5 py-3 text-[16px] font-bold text-[var(--surface)] shadow-lg shadow-[var(--forest)]/15 transition-all active:scale-[.98] hover:bg-[var(--forest-dark)]"
    >
      Continue
      <LuArrowRight className="size-5" aria-hidden="true" />
    </button>
  )
}
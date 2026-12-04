import { LuBot } from "react-icons/lu";
export function AiInsight({
  name,
  repaidPercent,
}: {
  name: string;
  repaidPercent: number;
}) {
  return (
    <section className="mt-7" aria-labelledby="insight-heading">
      <div className="rounded-2xl border border-[#dce8bd] bg-[#f0f7df] p-4 dark:border-[var(--line)] dark:bg-[var(--subtle-surface)]">
        <div className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--lime)] text-[var(--forest)] dark:bg-[var(--forest)] dark:text-[var(--lime)]">
            <LuBot className="size-5" />
          </span>
          <div>
            <p id="insight-heading" className="text-sm font-bold">
              AI insight
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--forest-soft)]">
              {name.split(" ")[0]} has paid {repaidPercent}% of their recorded
              balance. A friendly reminder now may help close the remaining
              amount.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

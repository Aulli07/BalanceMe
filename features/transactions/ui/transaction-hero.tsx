import { formatNaira } from "@/shared/utils/format-naira";

export function TransactionHero({
  tag,
  amountLabel,
  amount,
}: {
  tag: string;
  amountLabel: string;
  amount: number;
}) {
  return (
    <div className="rounded-[1.75rem] border border-[var(--forest)] bg-[var(--forest)] p-6 text-[var(--surface)] shadow-sm shadow-[var(--forest)]/10 dark:border-[var(--line)] dark:bg-[var(--surface)] dark:text-[var(--ink)]">
      <div className="flex justify-between gap-3">
        <div className="space-y-4">
          <p className="text-sm font-medium text-[var(--surface)]/75 dark:text-[var(--muted)]">
            {amountLabel}
          </p>
          <p className="mt-1 text-3xl font-extrabold leading-none tracking-tight text-[var(--lime)] dark:text-[var(--forest)]">
            {formatNaira(amount)}
          </p>
        </div>
        <span className="items-start self-start rounded-full bg-[var(--surface)]/10 px-3 py-1 text-xs font-bold text-[var(--surface)] dark:bg-[var(--subtle-surface)] dark:text-[var(--forest)] dark:border dark:border-[var(--line)]">
          {tag}
        </span>
      </div>
    </div>
  );
}

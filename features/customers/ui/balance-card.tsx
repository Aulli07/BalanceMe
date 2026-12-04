import { formatNaira } from "@/shared/utils/format-naira";



export function BalanceCard({
  repaidPercent,
  owesNowAmount,
  paidTotalAmount,
}: {
  repaidPercent: number;
  owesNowAmount: number;
  paidTotalAmount: number;
}) {
  return (
    <section
      className="mt-6 overflow-hidden rounded-2xl bg-[var(--forest)] p-5 text-white dark:border dark:border-[var(--line)] dark:bg-[var(--surface)] dark:text-[var(--ink)]"
      aria-labelledby="balance-heading"
    >
      <div className="flex items-start justify-between">
        <div>
          <p
            id="balance-heading"
            className="text-sm font-semibold text-white/70 dark:text-[var(--muted)]"
          >
            Owes now
          </p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--lime)] dark:text-[var(--reddd)]">
            {formatNaira(owesNowAmount)}
          </p>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold dark:bg-[var(--subtle-surface)] dark:text-[var(--muted)]">
          Active balance
        </span>
      </div>
      <div className="mt-6">
        <div className="mb-2 flex justify-between text-xs text-white/70 dark:text-[var(--muted)]">
          <span>Repayment progress</span>
          <span>{repaidPercent}% paid</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/15 dark:bg-[var(--line)]">
          <div
            className="h-full rounded-full bg-[var(--lime)] dark:bg-[var(--forest)]"
            style={{ width: `${repaidPercent}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-white/70 dark:text-[var(--muted)]">
          Outstanding for 14 days · {formatNaira(paidTotalAmount)} repaid so far
        </p>
      </div>
    </section>
  );
}

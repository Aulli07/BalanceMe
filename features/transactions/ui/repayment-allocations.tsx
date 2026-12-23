import type { RepaymentAllocation } from "@/shared/types/domain";
import { formatNaira } from "@/shared/utils/format-naira";

export function RepaymentAllocations({
  allocations,
}: {
  allocations: RepaymentAllocation[];
}) {
  return (
    <div className="mt-6">
      <div className="flex items-end justify-between">
        <p className="text-sm font-bold text-[var(--forest-soft)]">
          Allocated to sales
        </p>
        <p className="text-xs font-bold text-[var(--muted)]">
          {allocations.length} allocation{allocations.length === 1 ? "" : "s"}
        </p>
      </div>
      <ul className="mt-3 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4">
        {allocations.map((allocation) => {
          return (
            <li
              key={allocation.saleTransactionId}
              className="flex flex-col gap-1 py-4"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="min-w-0 truncate text-sm font-bold text-[var(--ink)]">
                  Sale transaction
                </p>
                <p className="shrink-0 px-3 py-1.5 text-center text-md font-extrabold text-[var(--forest)]">
                  {formatNaira(allocation.debtAmountPaid)}
                </p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                  Allocation ID: {allocation.saleTransactionId}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

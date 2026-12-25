import { LuCircleAlert, LuUsersRound } from "react-icons/lu";

import { formatNaira } from "@/shared/utils/format-naira";
import type { DashboardDebtSummary } from "../types/dashboard-summary-type";



export function TotalOwed({ summary }: { summary: DashboardDebtSummary }) {
  const { totalOwedAmount, totalOverdueAmount, customers } = summary;

  return (
    <article className="relative overflow-hidden rounded-3xl bg-[var(--forest)] p-5 text-[var(--surface)] shadow-lg shadow-[var(--forest)]/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -right-30 h-85 w-80 rounded-full bg-white/5"
      />
      <h2 className="flex items-center gap-1.5 text-xs font-bold text-[var(--surface)]">
        <LuUsersRound className="size-3.5" aria-hidden="true" />
        Total owed to you
      </h2>
      <p className="mt-5 text-4xl font-bold tracking-tight text-[var(--lime)]">
        {formatNaira(totalOwedAmount)}
      </p>

      {totalOwedAmount === 0 ? (
        <p className="mt-3 text-sm font-semibold text-[var(--surface)]">
          Nobody owes you right now
        </p>
      ) : (
        <div className="mt-3 flex items-center justify-between text-sm font-semibold text-[var(--surface)]">
          <p className="text-sm font-semibold text-[var(--surface)]">
            {customers.length}{" "}
            {customers.length === 1 ? "customer" : "customers"} owing
          </p>
          <p
            className={
              totalOverdueAmount > 0
                ? "relative flex items-center justify-end gap-1.5 text-sm font-bold text-[var(--red)]"
                : "text-sm font-semibold text-[var(--red)]"
            }
          >
            {totalOverdueAmount > 0 && (
              <LuCircleAlert className="size-4 shrink-0" aria-hidden="true" />
            )}
            {totalOverdueAmount > 0
              ? `${formatNaira(totalOverdueAmount)} overdue`
              : "Nothing overdue"}
          </p>
        </div>
      )}
    </article>
  );
}

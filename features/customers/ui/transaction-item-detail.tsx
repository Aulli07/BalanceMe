import { LuChevronDown } from "react-icons/lu";
import { getCustomerTransactionBreakdown } from "../selectors/get-customer-transaction-breakdown";
import { formatNaira } from "@/shared/utils/format-naira";



export function TransactionItemDetail({
  transactionId,
}: {
  transactionId: string;
}) {
  const breakdown = getCustomerTransactionBreakdown(transactionId);
  if (!breakdown) return null;

  return (
    <details className="w-full overflow-hidden rounded-xl border border-[#e4e9df] bg-[var(--surface)] dark:border-[var(--line)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
        <span className="text-xs font-bold text-[var(--muted)]">
          View breakdown
        </span>
        <LuChevronDown className="size-4 text-[var(--muted)]" />
        {/* <span className="shrink-0 text-sm font-extrabold text-[#b45309] dark:text-[var(--reddd)]">
          Owes {formatNaira(breakdown.balanceAfter)}
        </span> */}
      </summary>

      <div className="grid gap-3 border-t border-[#e4e9df] px-4 py-4 text-sm dark:border-[var(--line)]">
        <div className="flex items-center justify-between gap-3 text-[var(--muted)]">
          <span>Balance before</span>
          <span className="font-semibold text-[var(--ink)]">
            {formatNaira(breakdown.balanceBefore)}
          </span>
        </div>

        {breakdown.sale && (
          <div className="grid gap-2 rounded-lg bg-[#f5f7f1] p-3 dark:bg-[var(--subtle-surface)]">
            <p className="truncate font-bold text-[var(--ink)]">
              New sale · {breakdown.sale.description}
            </p>
            <div className="flex justify-between gap-3 text-[var(--muted)]">
              <span>Product price</span>
              <span>{formatNaira(breakdown.sale.productPrice)}</span>
            </div>
            <div className="flex justify-between gap-3 text-[var(--muted)]">
              <span>Amount paid</span>
              <span>− {formatNaira(breakdown.sale.amountPaid)}</span>
            </div>
            <div className="flex justify-between gap-3 font-bold text-[var(--forest)]">
              <span>Added to debt</span>
              <span>+ {formatNaira(breakdown.newSaleOwed)}</span>
            </div>
          </div>
        )}

        {breakdown.allocations.length > 0 && (
          <div className="grid gap-2 rounded-lg bg-[#f5f7f1] p-3 dark:bg-[var(--subtle-surface)]">
            <p className="font-bold text-[var(--ink)]">
              {breakdown.transactionType === "repayment"
                ? "Repayment applied to"
                : "Repayment toward previous purchases"}
            </p>
            {breakdown.allocations.map((allocation) => (
              <div
                key={allocation.saleTransactionId}
                className="flex items-start justify-between gap-3 text-[var(--muted)]"
              >
                <span className="min-w-0 truncate">
                  {allocation.purchaseDescription}
                </span>
                <span className="shrink-0 font-semibold text-[var(--ink)]">
                  − {formatNaira(allocation.debtAmountPaid)}
                </span>
              </div>
            ))}
            <div className="flex justify-between gap-3 border-t border-[#dfe6d9] pt-2 font-bold text-[var(--forest)] dark:border-[var(--line)]">
              <span>Debt repaid</span>
              <span>− {formatNaira(breakdown.repaymentTotal)}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-[#e4e9df] pt-3 font-extrabold text-[var(--ink)] dark:border-[var(--line)]">
          <span>Current amount owed</span>
          <span className="text-base text-[var(--reddd)]">
            {formatNaira(breakdown.balanceAfter)}
          </span>
        </div>
      </div>
    </details>
  );
}

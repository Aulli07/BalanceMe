"use client";

import { useState, type ReactNode } from "react";
import { formatNaira } from "@/shared/utils/format-naira";

export function SaleAmounts({
  productPrice,
  amountPaid,
  balance,
  tag,
}: {
  productPrice: number;
  amountPaid: number;
  balance?: number;
  tag?: string;
}) {
  const [showOriginalBalance, setShowOriginalBalance] = useState(false);
  const originalBalance = Math.max(productPrice - amountPaid, 0);

  return (
    <div className="mt-4 grid grid-cols-2 gap-3">
      {tag === "sale" && (
        <AmountCard label="Amount paid" value={formatNaira(amountPaid)} />
      )}
      <AmountCard label="Purchase price" value={formatNaira(productPrice)} />
      {balance !== undefined && (
        <AmountCard
          label={`Amount to repay${showOriginalBalance ? " (original)" : ""}`}
          value={formatNaira(
            showOriginalBalance ? originalBalance : balance,
          )}
          highlighted
          action={
            <button
              type="button"
              onClick={() => setShowOriginalBalance((show) => !show)}
              aria-pressed={showOriginalBalance}
              aria-label={
                showOriginalBalance
                  ? "Show current amount to repay"
                  : "Show original amount owed"
              }
              className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--subtle-surface)] px-2.5 py-1 text-[10px] font-bold text-[var(--forest)] transition-colors hover:bg-[var(--line)]"
            >
              {showOriginalBalance ? "Current" : "Original"}
            </button>
          }
        />
      )}
    </div>
  );
}

function AmountCard({
  label,
  value,
  highlighted = false,
  action,
}: {
  label: string;
  value: string;
  highlighted?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
          {label}
        </p>
        {action}
      </div>
      <p
        className={`mt-1 text-lg font-extrabold ${highlighted ? "text-[var(--forest)]" : "text-[var(--ink)]"}`}
      >
        {value}
      </p>
    </div>
  );
}

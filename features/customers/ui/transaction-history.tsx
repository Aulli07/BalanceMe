"use client";
import { useState } from "react";
import Link from "next/link";
import { LuPlus, LuReceiptText, LuWallet } from "react-icons/lu";
import type { CustomerDetailTransactionItem } from "../types/customer-detail";
import { getDateString } from "@/features/transactions/utils/get-date-string";
import { formatNaira } from "@/shared/utils/format-naira";
import { sortCustomerTransactions } from "../selectors/sort-customer-transactions";
import { TransactionItemDetail } from "./transaction-item-detail";

export function CustomerTransactionHistory({
  transactions,
}: {
  transactions: CustomerDetailTransactionItem[];
}) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sortedTransactions = sortCustomerTransactions(
    transactions,
    oldestFirst ? "oldest" : "newest",
  );

  return (
    <section className="mt-7" aria-labelledby="history-heading">
      <div className="flex items-center justify-between">
        <h2 id="history-heading" className="text-lg font-bold">
          <button
            type="button"
            onClick={() => setOldestFirst((current) => !current)}
            aria-label={`Sort transactions ${oldestFirst ? "newest first" : "oldest first"}`}
            aria-pressed={oldestFirst}
            className="rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"
          >
            Transactions
          </button>
        </h2>
        <Link
          href="/add-entry"
          className="grid size-9 place-items-center rounded-full bg-[var(--forest)] text-[var(--lime)]"
          aria-label="Add transaction"
        >
          <LuPlus className="size-5" />
        </Link>
      </div>
      <div className="mt-3 space-y-2 divide-y divide-[var(--line)]">
        {sortedTransactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </section>
  );
}

function TransactionItem({
  transaction,
}: {
  transaction: CustomerDetailTransactionItem;
}) {
  const isRepayment = transaction.type === "repayment";

  return (
    <div className="flex flex-col border-x border-t border-[var(--forest)]/40 rounded-lg px-3 pt-2">
      <Link
        href={`/transactions/${transaction.id}`}
        className="flex min-h-[72px] items-center gap-3 py-3"
      >
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-full ${isRepayment ? "bg-[#e9f3df] text-[var(--forest)] dark:bg-[var(--subtle-surface)]" : "bg-[var(--forest)]/10 text-[var(--forest)]"}`}
        >
          {isRepayment ? (
            <LuWallet className="size-[18px]" />
          ) : (
            <LuReceiptText className="size-[18px]" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{transaction.title}</p>
          <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
            {getDateString(transaction.createdAt)}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end justify-center text-right">
          <p className="text-sm font-bold text-[var(--forest)]">
            {formatNaira(transaction.amount)}
          </p>
          {/* <p className="text-[10px] text-[var(--muted)]">
            {transaction.paymentStatus}
          </p> */}
        </div>
      </Link>
      <TransactionItemDetail breakdown={transaction.breakdown} />
    </div>
  );
}

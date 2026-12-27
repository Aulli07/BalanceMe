"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LuEllipsisVertical, LuPencil, LuTrash2 } from "react-icons/lu";

import { TransactionActivityItemProps } from "../types/transaction-props";
import { formatTransactionTime } from "../utils/format-time";
import { deleteTransactionAction } from "../services/transaction-actions";
import { formatNaira } from "@/shared/utils/format-naira";
import { getInitialsOfName } from "@/shared/utils/get-initials";

export function TransactionUi({
  transaction,
  name,
}: {
  transaction: TransactionActivityItemProps;
  name: string;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const mode =
    transaction.type === "sale"
      ? "sale"
      : transaction.type === "repayment"
        ? "repayment"
        : "sale_repayment";

  async function deleteTransaction() {
    setDeleting(true);
    const result = await deleteTransactionAction(transaction.id);
    setDeleting(false);
    setMenuOpen(false);
    if (!result.error) router.refresh();
  }

  return (
    <article className="relative flex min-h-18 items-center gap-2 border-b border-[var(--line)] py-2.5">
      <Link
        href={`/transactions/${transaction.id}`}
        className="flex min-w-0 flex-1 items-center gap-2.5"
      >
        {transaction.customer?.avatarUrl ? (
          <Image
            src={transaction.customer.avatarUrl}
            alt={name}
            width={48}
            height={48}
            className="size-9 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--line)] text-sm font-extrabold text-[var(--forest)]">
            {getInitialsOfName(name)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold leading-tight text-[var(--ink)]">
            {transaction.type === "sale"
              ? "Sale"
              : transaction.type === "repayment"
                ? "Repayment"
                : "Sale and repayment"}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium leading-tight text-[var(--muted)]">
            <span>{name}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={transaction.createdAt}>
              {formatTransactionTime(transaction.createdAt)}
            </time>
          </div>
        </div>

        <div className="flex min-w-[88px] shrink-0 flex-col items-end justify-center text-right">
          <p className="text-md font-extrabold leading-tight tracking-tight text-[var(--forest)]">
            {formatNaira(transaction.amount)}
          </p>
          <p
            className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-semibold leading-tight ${transaction.statusColor}`}
          >
            {transaction.status}
          </p>
        </div>
      </Link>

      <div className="relative shrink-0">
        <button
          type="button"
          aria-label="Transaction actions"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-8 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)]"
        >
          <LuEllipsisVertical className="size-5" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-9 z-30 w-32 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-1 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                router.push(
                  `/add-entry?mode=${mode}&customerId=${transaction.customerId}&transactionId=${transaction.id}`,
                );
              }}
              className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)]"
            >
              <LuPencil className="size-4" />
              Edit
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={deleteTransaction}
              className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#a43826] hover:bg-[#a43826]/10 disabled:opacity-50"
            >
              <LuTrash2 className="size-4" />
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

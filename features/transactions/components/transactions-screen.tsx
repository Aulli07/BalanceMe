"use client";

import { useMemo, useState } from "react";

import { TransactionActivity } from "./transaction-activity";
import { TransactionHeader } from "./transaction-header";
import { TransactionSummary } from "./transaction-summary";
import {
  filters,
  formatTransactionMonth,
  getTransactionMonthKey,
  getTransactionMonths,
} from "../data/txn-stuff";
import { getTransactionAmounts } from "../selectors/get-transaction-amounts";
import { handleTransactionExport } from "../selectors/handle-export";
import { TransactionData } from "../types/txn-data-types";



export function TransactionsScreen({ data }: { data: TransactionData[] }) {
  const [monthIndex, setMonthIndex] = useState(0);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");
  const months = useMemo(() => getTransactionMonths(data), [data]);
  const selectedMonth =
    months[monthIndex] ?? months[0] ?? getTransactionMonthKey(new Date());

  const { allTransactions, transactions, totalPrice, totalCollected } =
    useMemo(
      () => getTransactionAmounts(data, activeFilter, selectedMonth),
      [data, activeFilter, selectedMonth],
    );

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-18 text-[var(--ink)]">
      <TransactionHeader
        onDownload={() => handleTransactionExport(allTransactions)}
      />
      <TransactionSummary
        setActiveFilter={setActiveFilter}
        activeFilter={activeFilter}
        month={formatTransactionMonth(selectedMonth)}
        monthIndex={monthIndex}
        monthCount={months.length}
        onMonthChange={setMonthIndex}
        productPrice={totalPrice}
        collectedAmount={totalCollected}
      />
      <TransactionActivity transactions={transactions} />
    </main>
  );
}

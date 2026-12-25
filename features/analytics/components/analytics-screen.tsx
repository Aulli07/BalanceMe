"use client";

import { useMemo, useState } from "react";
import type { TransactionData } from "@/features/transactions/types/txn-data-types";
import { AnalyticsHeader } from "./analytics-header";
import { AnalyticsPeriodSelector } from "./analytics-period-selector";
import { AnalyticsSummaryCards } from "./analytics-summary-cards";
import { CustomerRankings } from "./customer-rankings";
import { MoneyTrend } from "./money-trend";
import { getAnalyticsData } from "../selectors/get-analytics-data";
import { handleExport } from "../selectors/handle-export";
import { ANALYTICS_PERIODS, type AnalyticsPeriod, type AnalyticsSelection } from "../data/analytics-data";
import { getTransactionMonths } from "@/features/transactions/data/txn-stuff";

export function AnalyticsScreen({ transactions }: { transactions: TransactionData[] }) {
  const [selection, setSelection] = useState<AnalyticsSelection>("TODAY");
  const months = useMemo(
    () => getTransactionMonths(transactions),
    [transactions],
  );
  const isDayPeriod = (value: AnalyticsSelection): value is AnalyticsPeriod =>
    ANALYTICS_PERIODS.some((period) => period.id === value);
  const analytics = useMemo(
    () =>
      isDayPeriod(selection)
        ? getAnalyticsData(transactions, selection)
        : getAnalyticsData(transactions, "TODAY", selection),
    [selection, transactions],
  );

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-20 text-[var(--ink)]">
      <AnalyticsHeader onExport={() => handleExport(analytics, selection)} />
      <div className="space-y-7 px-5 pt-4">
        <AnalyticsPeriodSelector
          periods={ANALYTICS_PERIODS}
          selectedPeriod={selection}
          onPeriodChange={setSelection}
          months={months}
        />
        <AnalyticsSummaryCards summary={analytics.summary} />
        <MoneyTrend points={analytics.trend} />
        <CustomerRankings topCustomers={analytics.topCustomers} topOwers={analytics.topOwers} />
      </div>
    </main>
  );
}

import type { AnalyticsPeriod } from "../data/analytics-data";
import type {
  AnalyticsCustomer,
  TransactionAnalyticsData,
  TrendPoint,
} from "../types/transaction-analytics";
import type { TransactionData } from "@/features/transactions/types/txn-data-types";
import { getTrendLength } from "./get-trend-length";
import { getDateKey } from "../utils/get-date-key";



export function getAnalyticsData(
  transactions: TransactionData[],
  period: AnalyticsPeriod,
  month?: string | null,
): TransactionAnalyticsData {
  const now = new Date();
  let startDate: Date;
  let endDate = now;
  let isMonthSelection = Boolean(month);

  if (month) {
    const [year, monthIndex] = month.split("-").map(Number);
    startDate = new Date(Date.UTC(year, monthIndex - 1, 1));
    endDate = new Date(Date.UTC(year, monthIndex, 0, 23, 59, 59, 999));
  } else {
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const offsets: Record<AnalyticsPeriod, number> = {
      TODAY: 0,
      YESTERDAY: 1,
      "7D": 6,
      "14D": 13,
      "30D": 29,
    };
    startDate = new Date(today);
    startDate.setUTCDate(startDate.getUTCDate() - offsets[period]);
  }

  const selected = transactions.filter((transaction) => {
    const date = new Date(transaction.createdAt);
    return date >= startDate && date <= endDate;
  });

  let totalReceived = 0;
  let purchaseAmountPaid = 0;
  let totalPurchasePrice = 0;
  let totalOwed = 0;

  for (const transaction of selected) {
    if (transaction.type === "repayment") {
      totalReceived += transaction.amountReceived;
    } else {
      totalReceived += transaction.sale.amountPaid;
      if (transaction.type === "sale_repayment") {
        totalReceived += transaction.amountReceived - transaction.sale.amountPaid;
      }
      purchaseAmountPaid += transaction.sale.amountPaid;
      totalPurchasePrice += transaction.sale.productPrice;
      const allocated = "allocatedPayments" in transaction
        ? transaction.allocatedPayments.reduce(
            (sum, allocation) => sum + allocation.debtAmountPaid,
            0,
          )
        : 0;
      totalOwed += Math.max(
        0,
        transaction.sale.productPrice -
          transaction.sale.amountPaid -
          allocated,
      );
    }
  }

  const trendLength = getTrendLength(startDate, endDate);
  const trend: TrendPoint[] = Array.from({ length: trendLength }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);
    const dateKey = getDateKey(date);
    const daily = selected.filter(
      (transaction) => getDateKey(new Date(transaction.createdAt)) === dateKey,
    );
    let amountReceived = 0;
    let owedAmount = 0;
    for (const transaction of daily) {
      if (transaction.type === "repayment") {
        amountReceived += transaction.amountReceived;
      } else {
        amountReceived += transaction.sale.amountPaid;
        owedAmount += Math.max(
          0,
          transaction.sale.productPrice - transaction.sale.amountPaid,
        );
      }
    }
    return {
      label:
        !isMonthSelection && period === "TODAY"
          ? "Today"
          : date.toLocaleDateString("en-NG", {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
            }),
      amountReceived,
      owedAmount,
    };
  });

  const customerTotals = new Map<
    string,
    { name: string; amountReceived: number; owedAmount: number }
  >();
  for (const transaction of selected) {
    const current = customerTotals.get(transaction.customerId) ?? {
      name: transaction.customer.name,
      amountReceived: 0,
      owedAmount: 0,
    };
    if (transaction.type === "repayment") {
      current.amountReceived += transaction.amountReceived;
    } else {
      current.amountReceived += transaction.sale.amountPaid;
      current.owedAmount += Math.max(
        0,
        transaction.sale.productPrice - transaction.sale.amountPaid,
      );
    }
    customerTotals.set(transaction.customerId, current);
  }

  const toCustomer = (
    key: "amountReceived" | "owedAmount",
  ): AnalyticsCustomer[] =>
    [...customerTotals.entries()]
      .sort((first, second) => second[1][key] - first[1][key])
      .slice(0, 3)
      .map(([customerId, values]) => ({
        customerId,
        name: values.name,
        value: values[key],
      }));

  return {
    summary: {
      totalReceivedAmount: totalReceived,
      totalOwedAmount: totalOwed,
      purchaseAmountPaid,
      totalPurchasePrice,
      collectionRate: totalPurchasePrice
        ? Math.round((purchaseAmountPaid / totalPurchasePrice) * 100)
        : 0,
      transactionCount: selected.length,
    },
    trend,
    topCustomers: toCustomer("amountReceived"),
    topOwers: toCustomer("owedAmount"),
  };
}

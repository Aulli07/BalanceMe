import {
  calculateCustomerOwedAmount as calculateOwedAmountFromSales,
  calculateSaleOutstandingAmount,
} from "./customer-financial-summary";
import type {
  CustomerDetailTransactionItem,
  CustomerMonthlyActivity,
  CustomerStats,
} from "../types/customer-detail";

export type CustomerDetailCalculationTransaction = {
  id: string;
  type: "sale" | "repayment" | "sale_repayment";
  note?: string;
  amountReceived?: number;
  createdAt: string;
  sale?: {
    description: string;
    productPrice: number;
    amountPaid: number;
  };
  allocations: Array<{
    saleTransactionId: string;
    debtAmountPaid: number;
    purchaseDescription: string;
  }>;
  allocatedPayments: Array<{ debtAmountPaid: number }>;
};

const monthLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function calculateRepaymentTotal(
  transaction: CustomerDetailCalculationTransaction,
): number {
  return transaction.allocations.reduce(
    (total, allocation) => total + allocation.debtAmountPaid,
    0,
  );
}

export function calculateNewSaleOwed(
  transaction: CustomerDetailCalculationTransaction,
): number {
  if (!transaction.sale) return 0;
  return Math.max(
    0,
    transaction.sale.productPrice - transaction.sale.amountPaid,
  );
}

export function calculateSaleOutstanding(
  transaction: CustomerDetailCalculationTransaction,
): number {
  if (!transaction.sale) return 0;

  const allocatedAmount = transaction.allocatedPayments.reduce(
    (total, allocation) => total + allocation.debtAmountPaid,
    0,
  );

  return calculateSaleOutstandingAmount({
    productPrice: transaction.sale.productPrice,
    amountPaid: transaction.sale.amountPaid,
    allocatedAmount,
  });
}

export function calculateCustomerOwedAmount(
  transactions: CustomerDetailCalculationTransaction[],
): number {
  const sales = transactions.flatMap((transaction) => {
    if (!transaction.sale) return [];

    return [{
      productPrice: transaction.sale.productPrice,
      amountPaid: transaction.sale.amountPaid,
      allocatedAmount: transaction.allocatedPayments.reduce(
        (total, allocation) => total + allocation.debtAmountPaid,
        0,
      ),
    }];
  });

  return calculateOwedAmountFromSales(sales);
}

export function calculateCustomerPaidTotal(
  transactions: CustomerDetailCalculationTransaction[],
): number {
  return transactions.reduce(
    (total, transaction) =>
      total +
      (transaction.type === "sale"
        ? (transaction.sale?.amountPaid ?? 0)
        : (transaction.amountReceived ?? 0)),
    0,
  );
}

export function countCustomerTransactions(
  transactions: CustomerDetailCalculationTransaction[],
): number {
  return transactions.length;
}

export function calculateCustomerMonthlyActivity(
  transactions: CustomerDetailCalculationTransaction[],
  now = new Date(),
): CustomerMonthlyActivity[] {
  const monthlyCounts = new Map<string, number>();

  for (const transaction of transactions) {
    const date = new Date(transaction.createdAt);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    monthlyCounts.set(monthKey, (monthlyCounts.get(monthKey) ?? 0) + 1);
  }

  return Array.from({ length: 6 }, (_, index) => {
    const offset = index - 5;
    const date = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

    return {
      month: monthLabels[date.getMonth()],
      count: monthlyCounts.get(monthKey) ?? 0,
    };
  });
}

export function calculateTransactionBalanceChange(
  transaction: CustomerDetailCalculationTransaction,
): number {
  const newSaleOwed = calculateNewSaleOwed(transaction);

  if (transaction.type === "repayment") {
    return -calculateRepaymentTotal(transaction);
  }

  if (transaction.type === "sale_repayment") {
    const allocatedToSale = transaction.allocatedPayments.reduce(
      (total, allocation) => total + allocation.debtAmountPaid,
      0,
    );
    return newSaleOwed - allocatedToSale;
  }

  return newSaleOwed;
}

export function buildCustomerTransactionHistory(
  transactions: CustomerDetailCalculationTransaction[],
): CustomerDetailTransactionItem[] {
  let balance = 0;

  return transactions.map((transaction) => {
    const repaymentTotal = calculateRepaymentTotal(transaction);
    const newSaleOwed = calculateNewSaleOwed(transaction);
    const saleOutstanding = calculateSaleOutstanding(transaction);
    const balanceBefore = balance;
    balance = Math.max(
      0,
      balance + calculateTransactionBalanceChange(transaction),
    );

    const sale = transaction.sale
      ? {
          description: transaction.sale.description,
          productPrice: transaction.sale.productPrice,
          amountPaid: transaction.sale.amountPaid,
        }
      : undefined;

    return {
      id: transaction.id,
      type: transaction.type,
      title:
        transaction.type === "repayment"
          ? "Repayment received"
          : transaction.type === "sale"
            ? "Sale"
            : "Sale and repayment",
      description:
        transaction.type === "repayment"
          ? (transaction.note ?? "Repayment received")
          : (sale?.description ?? "Sale"),
      amount:
        transaction.type === "sale"
          ? (sale?.amountPaid ?? 0)
          : (transaction.amountReceived ?? 0),
      createdAt: transaction.createdAt,
      paymentStatus:
        transaction.type === "repayment"
          ? "Received"
          : saleOutstanding === 0
            ? "Settled"
            : "Partially paid",
      breakdown: {
        transactionType: transaction.type,
        sale,
        balanceBefore,
        balanceAfter: balance,
        allocations: transaction.allocations,
        repaymentTotal,
        newSaleOwed,
      },
    };
  }).reverse();
}

export function calculateCustomerStats(
  transactions: CustomerDetailCalculationTransaction[],
): CustomerStats {
  return {
    paidTotalAmount: calculateCustomerPaidTotal(transactions),
    transactionCount: countCustomerTransactions(transactions),
    owesNowAmount: calculateCustomerOwedAmount(transactions),
  };
}

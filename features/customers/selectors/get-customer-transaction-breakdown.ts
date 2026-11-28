import { mockTransactions } from "@/shared/data/domain-mock-data";
import type { Transaction } from "@/shared/types/domain";

export function getCustomerTransactionBreakdown(transactionId: string) {
  const transaction = mockTransactions.find((item) => item.id === transactionId);
  if (!transaction) return undefined;

  const customerHistory = mockTransactions
    .filter((item) => item.customerId === transaction.customerId)
    .sort(
      (first, second) =>
        new Date(first.createdAt).getTime() -
        new Date(second.createdAt).getTime(),
    );
  const getBalanceChange = (item: Transaction) => {
    const allocated =
      item.type === "sale"
        ? 0
        : item.allocations.reduce(
            (total, allocation) => total + allocation.debtAmountPaid,
            0,
          );

    return item.type === "repayment"
      ? -allocated
      : item.sale.productPrice - item.sale.amountPaid - allocated;
  };

  let balanceBefore = 0;
  for (const item of customerHistory) {
    if (item.id === transaction.id) break;
    balanceBefore = Math.max(0, balanceBefore + getBalanceChange(item));
  }

  const balanceChange = getBalanceChange(transaction);
  const sourceAllocations =
    transaction.type === "sale" ? [] : transaction.allocations;
  const allocations = sourceAllocations.map((allocation) => {
    const purchase = mockTransactions.find(
      (item) => item.id === allocation.saleTransactionId,
    );

    return {
      ...allocation,
      purchaseDescription:
        purchase && purchase.type !== "repayment"
          ? purchase.sale.description
          : "Purchase",
    };
  });
  const sale =
    transaction.type === "repayment" ? undefined : transaction.sale;

  return {
    transactionType: transaction.type,
    sale,
    balanceBefore,
    balanceAfter: Math.max(0, balanceBefore + balanceChange),
    allocations,
    repaymentTotal: allocations.reduce(
      (total, allocation) => total + allocation.debtAmountPaid,
      0,
    ),
    newSaleOwed: sale ? sale.productPrice - sale.amountPaid : 0,
  };
}

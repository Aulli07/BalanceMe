import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";
import { TransactionData } from "../types/txn-data-types";

export function getTransactionActivity(transactions: TransactionData[]) {
  return transactions.map((transaction) => {
    if (transaction.type === "repayment") {
      return {
        ...transaction,
        description: transaction.note ?? "Repayment received",
        amount: transaction.amountReceived,
        status: "Received",
        statusColor: "bg-[var(--forest)]/10 text-[var(--forest)]",
      };
    }

    const allocatedAmount = transaction.allocatedPayments.reduce(
      (total, allocation) => total + allocation.debtAmountPaid,
      0,
    );
    const isSettled =
      getOutstandingAmount(
        transaction.sale.productPrice,
        transaction.sale.amountPaid,
        allocatedAmount,
      ) === 0;

    return {
      ...transaction,
      description: transaction.sale.description,
      amount:
        transaction.type === "sale"
          ? transaction.sale.amountPaid
          : transaction.amountReceived,
      status: isSettled ? "Settled" : "Partially paid",
      statusColor: isSettled
        ? "bg-[var(--forest)]/10 text-[var(--forest)]"
        : "bg-[#f7e4d3] text-[#81502f] dark:bg-[var(--forest)]/10 dark:text-[#ec8c77] dark:border dark:border-[var(--red)]",
    };
  });
}

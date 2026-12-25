import { TransactionActivityProps } from "../types/transaction-props";
import { getDayLabel } from "../utils/get-day-label";

export function getTransactionsForDay(transactions: TransactionActivityProps) {
  const transactionsByDay = transactions.reduce<Record<string, typeof transactions>>(
    (groups, transaction) => {
      const day = getDayLabel(transaction.createdAt);
      groups[day] ??= [];
      groups[day].push(transaction);
      return groups;
    },
    {},
  );

  return transactionsByDay;
}
import { getTransactionActivity } from "./get-transactions";
import { getFilteredTransactions } from "./get-filtered-transactions";
import {
  getTransactionMonthKey,
  type TransactionMonth,
} from "../data/txn-stuff";
import { getTransactionsForDay } from "./get-period-txns";
import { TransactionData } from "../types/txn-data-types";


export function getTransactionAmounts(
  data: TransactionData[],
  activeFilter: "Settled" | "Owed" | "All",
  month: TransactionMonth,
) {
  const allTransactions = getTransactionActivity(data);
  const monthTransactions = data.filter(
    (transaction) =>
      getTransactionMonthKey(new Date(transaction.createdAt)) === month,
  );
  const monthTransactionIds = new Set(
    monthTransactions.map((transaction) => transaction.id),
  );
  const transactions = getTransactionsForDay(
    getFilteredTransactions(
      allTransactions.filter((transaction) =>
        monthTransactionIds.has(transaction.id),
      ),
      activeFilter,
    ),
  );
  const totalPrice = monthTransactions.reduce(
    (total, transaction) =>
      transaction.type === "repayment" ? total : total + transaction.sale.productPrice,
    0,
  );
  const totalCollected = monthTransactions.reduce(
    (total, transaction) => {
      if (
        transaction.type === "repayment" ||
        transaction.type === "sale_repayment"
      ) {
        return total + transaction.amountReceived;
      }

      return total + transaction.sale.amountPaid;
    },
    0,
  );

  return { allTransactions, transactions, totalPrice, totalCollected };
}
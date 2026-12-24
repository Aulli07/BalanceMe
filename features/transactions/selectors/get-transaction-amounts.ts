import { getTransactionActivity } from "./get-transactions";
import { getFilteredTransactions } from "./get-filtered-transactions";
import { months } from "../data/txn-stuff";
import { getTransactionsForDay, getTransactionsForMonth } from "./get-period-txns";
import { TransactionData } from "../types/txn-data-types";


export function getTransactionAmounts(
  data: TransactionData[],
  activeFilter: "Settled" | "Owed" | "All",
  monthIndex: number,
) {
  const allTransactions = getTransactionActivity(data);
  const filteredTxns = getFilteredTransactions(allTransactions, activeFilter);
  const month = months[monthIndex];
  const transactions = getTransactionsForMonth(
    getTransactionsForDay(filteredTxns),
    month,
  );
  const monthName = month.split(" ")[0];
  const monthTransactions = data.filter((transaction) =>
    new Date(transaction.createdAt).toLocaleDateString("en-NG", {
      month: "short",
      timeZone: "UTC",
    }).includes(monthName),
  );
  const totalPrice = monthTransactions.reduce(
    (total, transaction) =>
      transaction.type === "repayment" ? total : total + transaction.sale.productPrice,
    0,
  );
  const totalCollected = monthTransactions.reduce(
    (total, transaction) =>
      transaction.type === "repayment"
        ? total + transaction.amountReceived
        : total + transaction.sale.amountPaid,
    0,
  );

  return { allTransactions, transactions, totalPrice, totalCollected };
}
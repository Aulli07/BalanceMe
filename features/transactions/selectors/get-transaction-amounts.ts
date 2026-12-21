import { getTransactionActivity } from "./get-transactions";
import { getFilteredTransactions } from "./get-filtered-transactions";
import { months } from "../data/txn-stuff";
import { getProductPriceForMonth } from "./get-product-price-amounts";
import { getCollectedAmountForMonth } from "./get-collected-amounts";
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
  const totalPrice = getProductPriceForMonth(data, month);
  const totalCollected = getCollectedAmountForMonth(data, month);

  return { allTransactions, transactions, totalPrice, totalCollected };
}
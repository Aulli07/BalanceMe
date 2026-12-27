import { DebtSaleTransaction } from "@/features/dashboard/types/owe-type";
import { isDebtOverdue } from "../utils/check-overdue-status";
import { getOutstandingAmount } from "./get-outstanding-amount";

export function getOwedDetailsOfTransaction(txn: DebtSaleTransaction) {
  const outstandingAmount = getOutstandingAmount(
    txn.sale.productPrice,
    txn.sale.amountPaid,
    0,
  );

  return {
    txn,
    outstandingAmount,
    owedStatus: outstandingAmount > 0,
    overdue: outstandingAmount > 0 && isDebtOverdue(txn.sale, new Date()),
  };
}
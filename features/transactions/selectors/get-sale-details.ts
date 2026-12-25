import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";
import type {
  RepaymentTransaction,
  SaleRepaymentTransaction,
} from "@/shared/types/domain";
import type { TransactionData } from "../types/txn-data-types";

type SaleTransactionData = Extract<
  TransactionData,
  { type: "sale" | "sale_repayment" }
>;

export function getSaleDetails(transaction: SaleTransactionData) {
  const allocatedAmount = transaction.allocatedPayments.reduce(
    (total, allocation) => total + allocation.debtAmountPaid,
    0,
  );

  return {
    productPrice: transaction.sale.productPrice,
    amountPaid: transaction.sale.amountPaid,
    balance: getOutstandingAmount(
      transaction.sale.productPrice,
      transaction.sale.amountPaid,
      allocatedAmount,
    ),
  };
}

export function getPaymentDetails(transaction: RepaymentTransaction | SaleRepaymentTransaction) {
  return {
    amountReceived: transaction.amountReceived,
    allocations: transaction.allocations,
  };
}

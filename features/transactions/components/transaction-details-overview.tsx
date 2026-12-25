import type { TransactionData } from "../types/txn-data-types";
import { getPaymentDetails, getSaleDetails } from "../selectors/get-sale-details";

import { PaymentTransactionUi } from "../ui/payment-transaction-ui";
import { SaleTransactionUi } from "../ui/sale-transaction-ui";
import { SaleRepaymentTransactionUi } from "../ui/sale-repayment-transaction-ui";



export function TransactionDetailsOverview({
  transaction,
}: {transaction: TransactionData}) {

  if (transaction.type === "sale_repayment") {
    const { productPrice, amountPaid, balance } = getSaleDetails(transaction);
    const mappedTransaction = {
      ...transaction,
      note: transaction.note ?? undefined,
    };
    return (
      <SaleRepaymentTransactionUi
        transaction={mappedTransaction}
        productPrice={productPrice}
        amountPaid={amountPaid}
        balance={balance}
        customerName={transaction.customer.name}
      />
    );
  }
  
  if (transaction.type === "repayment") {
    const mappedTransaction = {
      ...transaction,
      note: transaction.note ?? undefined,
    };
    const { amountReceived, allocations } = getPaymentDetails(mappedTransaction);

    return (
      <PaymentTransactionUi
        transaction={mappedTransaction}
        amountPaid={amountReceived}
        allocations={allocations}
        customerName={transaction.customer.name}
      />
    );
  }

  const mappedTransaction = {
    ...transaction,
    note: transaction.note ?? undefined,
  };
  const { productPrice, amountPaid, balance } = getSaleDetails(transaction);

  return (
    <SaleTransactionUi 
      transaction={mappedTransaction} 
      productPrice={productPrice}
      amountPaid={amountPaid}
      balance={balance}
      customerName={transaction.customer.name}
   />
  )
}

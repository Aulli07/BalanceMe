import type { SaleRepaymentTransaction } from "@/shared/types/domain";
import { RepaymentAllocations } from "./repayment-allocations";
import { SaleAmounts } from "./sale-amounts";
import { SaleDetails } from "./sale-details";
import { TransactionDateActions } from "./transaction-date-actions";
import { TransactionHero } from "./transaction-hero";

export function SaleRepaymentTransactionUi({
  transaction,
  productPrice,
  amountPaid,
  balance,
  customerName,
}: {
  transaction: SaleRepaymentTransaction;
  productPrice: number;
  amountPaid: number;
  balance: number;
  customerName: string;
}) {
  return (
    <section className="mt-5 flex flex-col px-5">
      <TransactionHero
        tag="Sale and repayment"
        amountLabel="Amount received"
        amount={transaction.amountReceived}
      />
      <SaleAmounts
        productPrice={productPrice}
        amountPaid={amountPaid}
        balance={balance}
        tag="sale"
      />
      <SaleDetails transaction={transaction} customerName={customerName} />
      <RepaymentAllocations allocations={transaction.allocations} />
      <TransactionDateActions createdAt={transaction.createdAt} />
    </section>
  );
}

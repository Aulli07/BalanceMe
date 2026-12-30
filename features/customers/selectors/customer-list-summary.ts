import { calculateCustomerOwedAmount } from "./customer-financial-summary";

export type CustomerListSaleRecord = {
  sale: {
    productPrice: number;
    amountPaid: number;
  } | null;
  allocatedPayments: Array<{ debtAmountPaid: number }>;
};

export function calculateCustomerListOwedAmount(
  transactions: CustomerListSaleRecord[],
): number {
  const sales = transactions.flatMap((transaction) => {
    if (!transaction.sale) return [];

    return [{
      ...transaction.sale,
      allocatedAmount: transaction.allocatedPayments.reduce(
        (amount, allocation) => amount + allocation.debtAmountPaid,
        0,
      ),
    }];
  });

  return calculateCustomerOwedAmount(sales);
}

export function countCustomerSales(
  transactions: CustomerListSaleRecord[],
): number {
  return transactions.length;
}

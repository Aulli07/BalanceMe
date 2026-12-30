import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";

export type CustomerOutstandingSale = {
  productPrice: number;
  amountPaid: number;
  allocatedAmount: number;
};

export function calculateSaleOutstandingAmount(
  sale: CustomerOutstandingSale,
): number {
  return getOutstandingAmount(
    sale.productPrice,
    sale.amountPaid,
    sale.allocatedAmount,
  );
}

export function calculateCustomerOwedAmount(
  sales: CustomerOutstandingSale[],
): number {
  return sales.reduce(
    (total, sale) => total + calculateSaleOutstandingAmount(sale),
    0,
  );
}

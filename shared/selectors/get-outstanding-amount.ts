export function getOutstandingAmount(
  productPrice: number,
  amountPaid: number,
  allocatedAmount: number,
): number {
  return Math.max(
    0,
    Number((productPrice - amountPaid - allocatedAmount).toFixed(2)),
  );
}

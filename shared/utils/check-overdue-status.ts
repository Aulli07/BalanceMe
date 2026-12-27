export function isDebtOverdue(
  sale: { dueAt: string },
  now: Date,
) {
  return new Date(sale.dueAt).getTime() <= now.getTime();
}
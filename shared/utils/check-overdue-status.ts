import { getDueDate } from "./get-due-date";

export function isDebtOverdue(
  sale: { createdAt: string },
  now: Date,
) {
  return new Date(getDueDate(sale.createdAt)).getTime() < now.getTime();
}
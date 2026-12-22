import type { CustomerTransactionItem } from "../types/customer-detail";

export function sortCustomerTransactions<T extends CustomerTransactionItem>(
  transactions: T[],
  order: "newest" | "oldest",
): T[] {
  return [...transactions].sort((first, second) => {
    const timeDifference =
      new Date(first.createdAt).getTime() -
      new Date(second.createdAt).getTime();

    return order === "oldest" ? timeDifference : -timeDifference;
  });
}

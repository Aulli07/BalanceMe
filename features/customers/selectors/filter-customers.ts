import { customerFilters } from "../data/customers";
import type { CustomerListItem } from "../types/customer-list";

export function filterCustomers(
  customers: CustomerListItem[],
  activeFilter: (typeof customerFilters)[number],
): CustomerListItem[] {
  switch (activeFilter) {
    case "All":
      return customers;
    case "Date":
      return [...customers].sort((first, second) =>
        second.createdAt.localeCompare(first.createdAt),
      );
    case "Pinned":
      return customers.filter((customer) => customer.pinned);
    case "Paid":
      return customers.filter((customer) => customer.owedAmount === 0);
    case "Owed":
      return customers.filter((customer) => customer.owedAmount > 0);
    case "Highest":
      return [...customers].sort(
        (first, second) =>
          second.saleCount - first.saleCount,
      );
    case "Lowest":
      return [...customers].sort(
        (first, second) =>
          first.saleCount - second.saleCount,
      );
    default:
      return customers;
  }
}

import type { OwingCustomer } from "../types";

export function getOwingCustomers(
  customers: OwingCustomer[] = [],
): OwingCustomer[] {
  return customers.filter((customer) => customer.owedAmount > 0);
}

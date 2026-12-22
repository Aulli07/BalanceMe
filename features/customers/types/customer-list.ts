import type { Customer } from "@/shared/types/domain";

export type CustomerListItem = Customer & {
  owedAmount: number;
  oldestOutstandingAt: string | null;
  saleCount: number;
};
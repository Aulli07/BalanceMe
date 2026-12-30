import type { Customer, CustomerLastReminded } from "@/shared/types/domain";

export type ReminderChannel = CustomerLastReminded["channel"];
export type ReminderCustomer = Customer & {
  owedAmount: number;
};

import type { Customer } from "@/shared/types/domain";
import type {
  CustomerMonthlyActivity,
  CustomerStats,
  CustomerDetailTransactionItem,
} from "./customer-detail";

export type CustomerDetailData = {
  customer: Customer;
  stats: CustomerStats;
  months: CustomerMonthlyActivity[];
  transactions: CustomerDetailTransactionItem[];
};

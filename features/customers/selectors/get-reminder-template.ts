import type { ReminderCustomer } from "../types/customer-reminder";
import { formatNaira } from "@/shared/utils/format-naira";

export function getReminderTemplate(
  customer: ReminderCustomer,
  businessName: string,
) {
  return `Hi ${customer.name}, a friendly reminder that you have an outstanding balance of ${formatNaira(customer.owedAmount)} with ${businessName}. Kindly settle when you can. Thank you!`;
}

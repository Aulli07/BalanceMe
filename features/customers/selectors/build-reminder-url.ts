import type { ReminderCustomer, ReminderChannel } from "../types/customer-reminder";
import { normalizeNigerianPhone } from "../utils";

/**
 * Builds the deep-link URL to open a customer's reminder message in WhatsApp,
 * SMS, or Email. Returns `null` when the customer is missing the contact info
 * required for the selected channel.
 */
export function buildReminderUrl(
  customer: ReminderCustomer,
  channel: ReminderChannel,
  message: string,
  businessName: string,
): string | null {
  if (channel === "whatsapp" && customer.phone) {
    return `https://wa.me/${normalizeNigerianPhone(customer.phone)}?text=${encodeURIComponent(message)}`;
  }

  if (channel === "sms" && customer.phone) {
    return `sms:${customer.phone.replace(/\s/g, "")}?body=${encodeURIComponent(message)}`;
  }

  if (channel === "email" && customer.email) {
    const subject = `Payment reminder from ${businessName}`;
    return `mailto:${customer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  return null;
}


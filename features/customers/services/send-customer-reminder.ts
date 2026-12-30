import { buildReminderUrl } from "../selectors/build-reminder-url";
import type { ReminderCustomer, ReminderChannel } from "../types/customer-reminder";
import { channelLabel } from "../utils";
import { recordCustomerReminderAction } from "./reminder-actions";

interface SendCustomerReminderParams {
  customer: ReminderCustomer;
  channel: ReminderChannel;
  message: string;
  businessName: string;
  onRecorded: (customerId: string, channel: ReminderChannel) => void;
}

/**
 * Opens the customer's selected messaging channel with a pre-filled reminder
 * message, then records the reminder attempt on the server and updates local
 * state via `onRecorded`. Returns a user-facing status/toast message.
 */
export async function sendCustomerReminder({
  customer,
  channel,
  message,
  businessName,
  onRecorded,
}: SendCustomerReminderParams): Promise<string> {
  const url = buildReminderUrl(customer, channel, message, businessName);

  if (!url) {
    return `Add ${channel === "email" ? "an email address" : "a phone number"} first.`;
  }

  // Open the external messaging app before recording the attempt.
  window.open(url, "_blank", "noopener,noreferrer");

  try {
    const result = await recordCustomerReminderAction(customer.id, channel);
    if (result.error) {
      return result.error;
    }

    onRecorded(customer.id, channel);
    return `Opening ${channelLabel(channel)}…`;
  } catch {
    return "Could not record the reminder attempt.";
  }
}


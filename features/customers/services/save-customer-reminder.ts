import type { ReminderCustomer } from "../types/customer-reminder";
import { saveCustomerReminderAction } from "./reminder-actions";

interface PersistCustomerReminderParams {
  customerId: string;
  reminder: ReminderCustomer["reminder"];
  onSaved: (
    customerId: string,
    reminder: ReminderCustomer["reminder"],
  ) => void;
}

/**
 * Saves or clears a scheduled reminder for a customer in the database.
 * On success, updates local state via `onSaved` and returns the action result
 * so the caller (e.g. `ReminderSheet`) can display any error inline.
 */
export async function persistCustomerReminder({
  customerId,
  reminder,
  onSaved,
}: PersistCustomerReminderParams): Promise<{ error: string | null }> {
  try {
    const result = await saveCustomerReminderAction(
      customerId,
      reminder ?? null,
    );
    if (result.error) return result;

    onSaved(customerId, reminder);
    return result;
  } catch {
    return { error: "Could not save the reminder. Please try again." };
  }
}


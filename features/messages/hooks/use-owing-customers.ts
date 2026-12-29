"use client";

import { useState } from "react";
import type {
  CustomerMessageState,
  OwingCustomer,
  OwingSort,
  ReminderChannel,
} from "../types";
import { formatNaira } from "@/shared/utils/format-naira";

/**
 * Picks the best default messaging channel based on the contact details
 * saved on a customer's profile.
 */
const defaultChannel = (customer: OwingCustomer): ReminderChannel =>
  customer.phone ? "whatsapp" : customer.email ? "email" : "sms";

/**
 * Builds the default payment reminder message pre-filled for a customer.
 */
export function getReminderTemplate(
  customer: OwingCustomer,
  businessName: string,
) {
  return `Hi ${customer.name}, a friendly reminder that you have an outstanding balance of ${formatNaira(customer.owedAmount)} with ${businessName}. Kindly settle when you can. Thank you!`;
}

/**
 * Manages client-side state for the owing customers screen:
 * - tracks the customer list (reminders and last-reminded timestamps)
 * - holds per-customer message drafts and selected channels
 * - provides helpers to filter, sort, and update local state after server writes
 */
export function useOwingCustomers(
  initialCustomers: OwingCustomer[] = [],
  businessName = "your business",
) {
  const [customers, setCustomers] = useState(initialCustomers);

  // Initialize one message draft and default channel per customer.
  const [messages, setMessages] = useState<CustomerMessageState>(() =>
    Object.fromEntries(
      initialCustomers.map((customer) => [
        customer.id,
        {
          channel: defaultChannel(customer),
          message: getReminderTemplate(customer, businessName),
        },
      ]),
    ),
  );

  // Sum of every customer's outstanding balance for the header summary card.
  const totalOwedAmount = customers.reduce(
    (total, customer) => total + customer.owedAmount,
    0,
  );

  /** Updates the draft reminder text for a single customer. */
  const updateMessage = (customerId: string, message: string) =>
    setMessages((current) => ({
      ...current,
      [customerId]: { ...current[customerId], message },
    }));

  /** Switches the active messaging channel (WhatsApp / SMS / Email) for a customer. */
  const setChannel = (customerId: string, channel: ReminderChannel) =>
    setMessages((current) => ({
      ...current,
      [customerId]: { ...current[customerId], channel },
    }));

  /** Restores a customer's draft message back to the default template. */
  const resetMessage = (customer: OwingCustomer) =>
    updateMessage(customer.id, getReminderTemplate(customer, businessName));

  /** Reflects a newly saved or cleared reminder schedule in local state. */
  const saveReminder = (
    customerId: string,
    reminder: OwingCustomer["reminder"],
  ) =>
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === customerId ? { ...customer, reminder } : customer,
      ),
    );

  /** Records the latest reminder channel and timestamp in local state. */
  const recordReminder = (customerId: string, channel: ReminderChannel) =>
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === customerId
          ? {
              ...customer,
              lastReminded: { channel, at: new Date().toISOString() },
            }
          : customer,
      ),
    );

  /** Filters customers by search query and sorts by amount, oldest debt, or name. */
  const getSortedCustomers = (sort: OwingSort, query: string) => {
    const normalizedQuery = query.trim().toLowerCase();
    return customers
      .filter((customer) =>
        customer.name.toLowerCase().includes(normalizedQuery),
      )
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "oldest")
          return +new Date(a.owingSince) - +new Date(b.owingSince);
        return b.owedAmount - a.owedAmount;
      });
  };

  return {
    businessName,
    customers,
    messages,
    totalOwedAmount,
    getSortedCustomers,
    updateMessage,
    setChannel,
    resetMessage,
    saveReminder,
    recordReminder,
  };
}

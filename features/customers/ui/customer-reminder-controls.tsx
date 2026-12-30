"use client";

import { useState } from "react";
import { LuRotateCcw, LuSend } from "react-icons/lu";
import { useRouter } from "next/navigation";

import type { Customer } from "@/shared/types/domain";
import { getOptionData } from "../data/customer-reminder-options";
import { getReminderTemplate } from "../selectors/get-reminder-template";
import type { ReminderCustomer, ReminderChannel } from "../types/customer-reminder";
import { persistCustomerReminder } from "../services/save-customer-reminder";
import { sendCustomerReminder } from "../services/send-customer-reminder";
import { ReminderSheet } from "./reminder-sheet";

export function CustomerReminderControls({
  customer,
  owedAmount,
  businessName,
}: {
  customer: Customer;
  owedAmount: number;
  businessName: string;
}) {
  const router = useRouter();
  const reminderCustomer: ReminderCustomer = { ...customer, owedAmount };
  const [channel, setChannel] = useState<ReminderChannel>(
    customer.phone ? "whatsapp" : customer.email ? "email" : "sms",
  );
  const [message, setMessage] = useState(() =>
    getReminderTemplate(reminderCustomer, businessName),
  );
  const [reminderOpen, setReminderOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const options = getOptionData(reminderCustomer);

  async function handleSend() {
    const result = await sendCustomerReminder({
      customer: reminderCustomer,
      channel,
      message,
      businessName,
      onRecorded: () => router.refresh(),
    });
    setFeedback(result);
    window.setTimeout(() => setFeedback(""), 2600);
  }

  async function handleSaveReminder(
    customerId: string,
    reminder: ReminderCustomer["reminder"],
  ) {
    return persistCustomerReminder({
      customerId,
      reminder,
      onSaved: () => router.refresh(),
    });
  }

  return (
    <section className="mt-8" aria-labelledby="customer-reminder-heading">
      <h2
        id="customer-reminder-heading"
        className="text-lg font-bold text-[var(--ink)]"
      >
        Payment reminder
      </h2>

      <fieldset className="mt-4">
        <legend className="sr-only">Send with</legend>
        <div className="flex flex-wrap gap-2">
          {options.map(({ id, label, icon: Icon, available, hint }) => (
            <button
              key={id}
              type="button"
              title={available ? `Send via ${label}` : hint}
              aria-pressed={channel === id}
              disabled={!available}
              onClick={() => setChannel(id)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${channel === id && available ? "border-[var(--forest)] bg-[var(--forest)] text-[var(--forest-contrast)]" : "border-[var(--line)] bg-transparent text-[var(--ink)]"} disabled:cursor-not-allowed disabled:opacity-45`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {available ? label : hint}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 rounded-xl border border-[var(--line)] p-3 focus-within:ring-2 focus-within:ring-[var(--lime)]">
        <textarea
          aria-label={`Message for ${customer.name}`}
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="block w-full resize-y bg-transparent text-sm leading-relaxed text-[var(--ink)] outline-none"
        />
        <button
          type="button"
          onClick={() =>
            setMessage(getReminderTemplate(reminderCustomer, businessName))
          }
          className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[var(--forest)]"
        >
          <LuRotateCcw className="size-3.5" aria-hidden="true" />
          Reset template
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => void handleSend()}
          disabled={!customer.phone && !customer.email}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-4 py-2.5 text-sm font-bold text-[var(--forest-contrast)] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <LuSend className="size-4" aria-hidden="true" />
          Send
        </button>
        <button
          type="button"
          onClick={() => setReminderOpen(true)}
          className="min-h-11 rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-bold text-[var(--ink)]"
        >
          {customer.reminder ? "Edit reminder" : "Set reminder"}
        </button>
      </div>

      {feedback && (
        <p role="status" className="mt-3 text-sm font-medium text-[var(--muted)]">
          {feedback}
        </p>
      )}

      {reminderOpen && (
        <ReminderSheet
          key={`${customer.id}:${customer.reminder?.date ?? "new"}`}
          customer={reminderCustomer}
          onClose={() => setReminderOpen(false)}
          onSave={handleSaveReminder}
        />
      )}
    </section>
  );
}

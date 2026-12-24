"use client";

import { useState } from "react";
import { EntryCustomer } from "./entry-customer";
import { EntryContinue } from "./entry-continue";

import { DebtEntry } from "./debt-entry";
import { RepaymentEntry } from "./repayment-entry";
import { DebtRepaymentEntry } from "./debt-repayment-entry";
import type { FormType } from "../types/entry-type";
import { EntryValidationError } from "../ui/entry-validation-error";

export function AddEntryOne({ form }: { form: FormType }) {
  const [isValidationErrorOpen, setIsValidationErrorOpen] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const {
    customer,
    setCustomer,
    setStep,
    entryType,
  } = form;

  async function continueToDetails() {
    const result = await form.validateStep(1);
    if (result.valid) {
      setIsValidationErrorOpen(false);
      setStep(2);
      return;
    }

    setValidationMessage(result.error ?? "Check the entry details.");
    setIsValidationErrorOpen(true);
  }

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] flex-col px-5 pb-10 pt-5">
      <EntryCustomer
        setCustomer={setCustomer}
        customer={customer}
        customers={form.initialCustomers}
      />
      {entryType === 2 && <DebtRepaymentEntry form={form} />}
      {entryType === 1 && <RepaymentEntry form={form} />}
      {entryType === 0 && <DebtEntry form={form} />}

      {isValidationErrorOpen && validationMessage && (
        <EntryValidationError
          message={validationMessage}
          onClose={() => setIsValidationErrorOpen(false)}
        />
      )}
      <EntryContinue
        onContinue={continueToDetails}
      />
    </main>
  );
}

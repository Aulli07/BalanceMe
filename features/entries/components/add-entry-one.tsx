"use client";

import { useState } from "react";
import { EntryCustomer } from "./entry-customer";
import { EntryContinue } from "./entry-continue";

import { getCurrentPurchases } from "../selectors/get-current-purchase";
import { canContinueEntry } from "../selectors/can-continue-entry";

import { DebtEntry } from "./debt-entry";
import { RepaymentEntry } from "./repayment-entry";
import { DebtRepaymentEntry } from "./debt-repayment-entry";
import { FormType } from "../types/entry-type";
import { EntryValidationError } from "../ui/entry-validation-error";

export function AddEntryOne({ form }: { form: FormType }) {
  const [isValidationErrorOpen, setIsValidationErrorOpen] = useState(false);
  const {
    customer,
    setCustomer,
    productPrice,
    amountPaid,
    amountRepaid,
    setStep,
    entryType,
    selectedPurchases,
  } = form;
  const currentPurchases = getCurrentPurchases(customer, selectedPurchases);
  const validationError = canContinueEntry({
    customer,
    entryType,
    productPrice,
    amountPaid,
    amountRepaid,
    selectedPurchases: currentPurchases,
  });

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] flex-col px-5 pb-10 pt-5">
      <EntryCustomer setCustomer={setCustomer} customer={customer} />
      {entryType === 2 && <DebtRepaymentEntry form={form} />}
      {entryType === 1 && <RepaymentEntry form={form} />}
      {entryType === 0 && <DebtEntry form={form} />}

      {isValidationErrorOpen && validationError && (
        <EntryValidationError
          message={validationError}
          onClose={() => setIsValidationErrorOpen(false)}
        />
      )}
      <EntryContinue
        setStep={setStep}
        canContinue={!validationError}
        onBlockedContinue={() => setIsValidationErrorOpen(true)}
      />
    </main>
  );
}

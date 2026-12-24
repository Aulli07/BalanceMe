"use client";

import { AddEntryHeader } from "./entry-header";
import { AddEntryOne } from "./add-entry-one";
import { AddEntryTwo } from "./add-entry-two";
import { AddEntryThree } from "./add-entry-three";
import { useEntryForm } from "../hooks/useEntryForm";
import type { EntryFormOptions } from "../types/entry-type";

export function AddEntryForm(options: EntryFormOptions) {
  const form = useEntryForm(options);

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {form.step !== 3 && (
        <AddEntryHeader step={form.step} setStep={form.setStep} />
      )}
      {form.step === 1 && <AddEntryOne form={form} />}
      {form.step === 2 && <AddEntryTwo form={form} />}
      {form.step === 3 && <AddEntryThree setStep={form.setStep} />}
    </main>
  );
}

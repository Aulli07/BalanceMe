import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AddEntryHeader } from "@/features/entries/components/entry-header";
import { AddEntryOne } from "@/features/entries/components/add-entry-one";
import { AddEntryTwo } from "@/features/entries/components/add-entry-two";
import { AddEntryThree } from "@/features/entries/components/add-entry-three";
import { useEntryForm } from "@/features/entries/hooks/useEntryForm";
import type { EntryFormOptions } from "@/features/entries/types/entry-type";
import { getAddEntryData } from "@/features/entries/services/get-add-entry-data";
import { auth } from "@/lib/auth";

export default async function AddEntryPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; customerId?: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const data = await getAddEntryData(session.user.id);
  if (!data) redirect("/onboarding/business");

  const params = await searchParams;
  const mode = params.mode;
  const customerId = params.customerId;
  const { customers, outstandingPurchases } = data;

  const preselectedCustomer = customers.find(
    (customer) => customer.id === customerId,
  );
  const initialEntryType =
    mode === "repayment" ? 1 : mode === "sale" ? 0 : 2;

  return (
    <AddEntryForm
      key={`${mode ?? "default"}:${customerId ?? ""}`}
      initialCustomer={preselectedCustomer}
      initialEntryType={initialEntryType}
      initialCustomers={customers}
      initialPurchases={outstandingPurchases}
    />
  );
}

function AddEntryForm(options: EntryFormOptions) {
  const form = useEntryForm(options);

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      {form.step !== 3 && <AddEntryHeader step={form.step} setStep={form.setStep} />}

      {form.step === 1 && (
        <AddEntryOne form={form} />
      )}

      {form.step === 2 && (
        <AddEntryTwo form={form} />
      )}

      {form.step === 3 && <AddEntryThree setStep={form.setStep} />}

    </main>
  );
}

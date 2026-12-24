import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AddEntryForm } from "@/features/entries/components/add-entry-form";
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

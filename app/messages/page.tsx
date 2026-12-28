import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { OwingCustomersPage } from "@/features/messages/ui/owing-customers-page";
import { getCustomerListData } from "@/features/customers/services/get-customer-list-data";
import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");

  // The message center only lists customers who currently have an open balance.
  const customers = (await getCustomerListData(business.id))
    .filter((customer) => customer.owedAmount > 0)
    .map((customer) => ({
      ...customer,
      owingSince: customer.oldestOutstandingAt ?? customer.createdAt,
    }));

  return (
    <OwingCustomersPage customers={customers} businessName={business.name} />
  );
}

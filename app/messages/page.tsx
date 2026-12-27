import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { OwingCustomersPage } from "@/features/messages/ui/owing-customers-page";
import { getCustomerListData } from "@/features/customers/services/get-customer-list-data";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true, name: true },
  });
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

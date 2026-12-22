import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { CustomersScreen } from "@/features/customers/components/customers-screen";
import { getCustomerListData } from "@/features/customers/services/get-customer-list-data";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const activeBusiness = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!activeBusiness) redirect("/onboarding/business");

  const customers = await getCustomerListData(activeBusiness.id);

  return <CustomersScreen customers={customers} />;
}

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { CustomersScreen } from "@/features/customers/components/customers-screen";
import { getCustomerListData } from "@/features/customers/services/get-customer-list-data";
import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const activeBusiness = await getActiveBusinessFromDatabase(session.user.id);
  if (!activeBusiness) redirect("/onboarding/business");

  const customers = await getCustomerListData(activeBusiness.id);

  return <CustomersScreen customers={customers} />;
}

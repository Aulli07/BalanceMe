import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getTransactionData } from "@/features/transactions/services/get-transaction-data";
import { AnalyticsScreen } from "@/features/analytics/components/analytics-screen";

export default async function TransactionAnalyticsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) redirect("/onboarding/business");

  const transactions = await getTransactionData(business.id);
  return <AnalyticsScreen transactions={transactions} />;
}

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";
import { getTransactionData } from "@/features/transactions/services/get-transaction-data";
import { AnalyticsScreen } from "@/features/analytics/components/analytics-screen";

export default async function TransactionAnalyticsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");

  const transactions = await getTransactionData(business.id);
  return <AnalyticsScreen transactions={transactions} />;
}

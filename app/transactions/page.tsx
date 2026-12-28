import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";
import { TransactionsScreen } from "@/features/transactions/components/transactions-screen";
import { getTransactionData } from "@/features/transactions/services/get-transaction-data";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/sign-in");
  }

  const activeBusiness = await getActiveBusinessFromDatabase(session.user.id);
  if (!activeBusiness) {
    redirect("/onboarding/business");
  }

  const data = await getTransactionData(activeBusiness.id);

  return <TransactionsScreen data={data} />;
}

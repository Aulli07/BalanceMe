import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { TransactionsScreen } from "@/features/transactions/components/transactions-screen";
import { getTransactionData } from "@/features/transactions/services/get-transaction-data";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/sign-in");
  }

  const activeBusiness = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!activeBusiness) {
    redirect("/onboarding/business");
  }

  const data = await getTransactionData(activeBusiness.id);

  return <TransactionsScreen data={data} />;
}

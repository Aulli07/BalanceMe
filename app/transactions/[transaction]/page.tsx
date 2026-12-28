import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { TransactionDetailsHeader } from "@/features/transactions/components/transaction-details-header";
import { TransactionDetailsOverview } from "@/features/transactions/components/transaction-details-overview";
import { getTransactionData } from "@/features/transactions/services/get-transaction-data";
import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";
export default async function TransactionPage({
  params 
}: {
  params: Promise<{ transaction: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");
  const { transaction: transactionId } = await params;
  const transactions = await getTransactionData(business.id);
  const transaction = transactions.find((item) => item.id === transactionId);
  if (!transaction) notFound();

  return (
    <main className="flex flex-col gap-3 bg-[var(--paper)] pb-16 text-[var(--ink)]">
      <TransactionDetailsHeader />
      <TransactionDetailsOverview transaction={transaction} />
    </main>
  );
}

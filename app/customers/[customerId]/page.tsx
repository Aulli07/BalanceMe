import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { getCustomerDetailData } from "@/features/customers/services/get-customer-detail-data";
import { AiInsight } from "@/features/customers/ui/ai-insight";
import { BalanceCard } from "@/features/customers/ui/balance-card";
import { CustomerProfile } from "@/features/customers/ui/customer-profile";
import { CustomerStatsCards } from "@/features/customers/ui/customer-stats";
import { DetailTopbar } from "@/features/customers/ui/detail-topbar";
import { InteractionChart } from "@/features/customers/ui/interaction-chart";
import { CustomerTransactionHistory } from "@/features/customers/ui/transaction-history";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function CustomerPage({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) notFound();

  const { customerId } = await params;
  const data = await getCustomerDetailData(business.id, customerId);
  if (!data) notFound();

  const totalHandled = data.stats.paidTotalAmount + data.stats.owesNowAmount;
  const repaidPercent = totalHandled
    ? Math.round((data.stats.paidTotalAmount / totalHandled) * 100)
    : 100;

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-28 text-[var(--ink)]">
      <section className="px-5 pt-5">
        <DetailTopbar
          customer={data.customer}
          stats={data.stats}
          transactions={data.transactions}
        />
        <CustomerProfile customer={data.customer} />
        <BalanceCard
          repaidPercent={repaidPercent}
          owesNowAmount={data.stats.owesNowAmount}
          paidTotalAmount={data.stats.paidTotalAmount}
        />
        <CustomerStatsCards stats={data.stats} />
        <AiInsight name={data.customer.name} repaidPercent={repaidPercent} />
        <InteractionChart months={data.months} stats={data.stats} />
        <CustomerTransactionHistory transactions={data.transactions} />
      </section>
    </main>
  );
}

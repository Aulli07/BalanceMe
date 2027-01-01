import { headers } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";

import { getCustomerDetailData } from "@/features/customers/services/get-customer-detail-data";
import { CustomerAiSuggestions } from "@/features/customers/components/customer-ai-suggestions";
import { BalanceCard } from "@/features/customers/ui/balance-card";
import { CustomerProfile } from "@/features/customers/ui/customer-profile";
import { CustomerStatsCards } from "@/features/customers/ui/customer-stats";
import { DetailTopbar } from "@/features/customers/ui/detail-topbar";
import { InteractionChart } from "@/features/customers/ui/interaction-chart";
import { CustomerTransactionHistory } from "@/features/customers/ui/transaction-history";
import { CustomerReminderControls } from "@/features/customers/ui/customer-reminder-controls";

import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";



export default async function CustomerPage({
  params,
}: {
  params: Promise<{ customerId: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");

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
        <InteractionChart months={data.months} stats={data.stats} />
        <CustomerReminderControls
          customer={data.customer}
          owedAmount={data.stats.owesNowAmount}
          businessName={business.name}
        />
        <CustomerAiSuggestions customerName={data.customer.name} />
        <CustomerTransactionHistory transactions={data.transactions} />
      </section>
    </main>
  );
}

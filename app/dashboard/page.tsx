import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { Header } from "@/shared/components/header";

import { Greeting } from "@/features/dashboard/components/greeting";
import { TotalOwed } from "@/features/dashboard/components/total-owed";
import { WhoOwesYou } from "@/features/dashboard/components/who-owes-you";
import prisma from "@/lib/prisma";
import {
  getDashboardData,
  type DashboardData,
} from "@/features/dashboard/services/get-dashboard-data";
import { getDashboardDebtSummary } from "@/features/dashboard/selectors/get-dashboard-debt-summary";
import { sortCustomers } from "@/shared/selectors/sort-customer-debt-summaries";

export const dynamic = "force-dynamic";


// RESET THE DATA, MIGRATE THE MODELS, RUN THE PROJECT
// ASK AI WHAT TO DO ABOUT THE HOME PAGE IN FOOTY IQ, WHETHER IT IS TO BE DYNAMIC, AND ALSO THE FACT
// THAT IT IS DEPENDENT ON DATA


export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/sign-in");
  }

  const userId = session.user.id;

  const activeBusiness = await prisma.business.findFirst({
    where: { ownerId: userId },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!activeBusiness) redirect("/onboarding/business");

  const businessId = activeBusiness.id;
  const dashboardData = await getDashboardData(businessId);
  if (!dashboardData) redirect("/onboarding/business");

  return (
    <main className="bg-[var(--paper)] px-6 pb-18 pt-3 text-[var(--ink)]">
      <Header />
      <Dashboard data={dashboardData} />
    </main>
  );
}




function Dashboard({ data }: { data: DashboardData }) {
  const summary = getDashboardDebtSummary(data);

  return (
    <section className="grid gap-3 pb-6">
      <Greeting name={data.owner.name} />
      <TotalOwed summary={summary} />
      <WhoOwesYou customers={sortCustomers(summary.customers)} />
    </section>
  );
}
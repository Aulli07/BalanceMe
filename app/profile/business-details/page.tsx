import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { BusinessDetailsForm } from "@/features/profile/components/business-details-form";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export default async function BusinessDetailsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });

  return (
    <BusinessDetailsForm
      initialDetails={{
        fullName: user?.name ?? "",
        email: user?.email ?? "",
        userPhone: user?.phoneNo ?? "",
        businessName: business.name,
        category: business.category,
        businessPhone: business.phone ?? "",
        address: business.address ?? "",
      }}
    />
  );
}

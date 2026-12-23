import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { ProfileHeader } from "@/features/profile/components/profile-header";
import { ProfileIntro } from "@/features/profile/components/profile-intro";
import { ProfileSections } from "@/features/profile/components/profile-sections";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
  });
  if (!business) redirect("/onboarding/business");
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });

  return (
    <main className="min-h-screen pb-18 bg-[var(--paper)] text-[var(--ink)]">
      <ProfileHeader />
      <div className="px-5 ">
        <ProfileIntro
          name={user?.name ?? "Your account"}
          businessName={business.name}
          avatarUrl={user?.image ?? undefined}
        />
        <ProfileSections />
      </div>
    </main>
  );
}

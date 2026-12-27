import "server-only";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// Resolves the signed-in user's primary business for notification mutations.
export async function getNotificationContext() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { businessId: null, error: "Please sign in." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) {
    return { businessId: null, error: "Set up a business first." };
  }

  return { businessId: business.id, error: null };
}

import "server-only";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

// Resolves the signed-in user's primary business for notification mutations.
export async function getNotificationContext() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { businessId: null, error: "Please sign in." };

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) {
    return { businessId: null, error: "Set up a business first." };
  }

  return { businessId: business.id, error: null };
}

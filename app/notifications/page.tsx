import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { NotificationsScreen } from "@/features/notifications/components/notifications-screen";
import { getNotificationData } from "@/features/notifications/services/get-notification-data";
import { auth } from "@/lib/auth";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const business = await getActiveBusinessFromDatabase(session.user.id);
  if (!business) redirect("/onboarding/business");

  const notifications = await getNotificationData(business.id);
  return <NotificationsScreen notifications={notifications} />;
}

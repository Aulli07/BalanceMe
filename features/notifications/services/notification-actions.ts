"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getNotificationContext } from "./notification-context";

const notificationIdSchema = z.string().min(1);

// A notification can only be marked read within the signed-in user's business.
export async function markNotificationReadAction(notificationId: string) {
  const parsedId = notificationIdSchema.safeParse(notificationId);
  if (!parsedId.success) return { error: "Invalid notification." };

  const { businessId, error } = await getNotificationContext();
  if (error || !businessId) return { error };

  await prisma.notification.updateMany({
    where: { id: parsedId.data, businessId, unread: true },
    data: { unread: false },
  });

  revalidatePath("/notifications");
  return { error: null };
}

// Mark-all is scoped to the user's business, never every business in the database.
export async function markAllNotificationsReadAction() {
  const { businessId, error } = await getNotificationContext();
  if (error || !businessId) return { error };

  await prisma.notification.updateMany({
    where: { businessId, unread: true },
    data: { unread: false },
  });

  revalidatePath("/notifications");
  return { error: null };
}

import "server-only";

import type { Prisma } from "@/generated/prisma/client";

type NotificationWrite = {
  businessId: string;
  title: string;
  detail: string;
  category: "Paid" | "Owed" | "Analytics";
  eventKey: string;
  transactionId?: string;
  customerId?: string;
};

// Keeps each notification in the same database transaction as its triggering event.
export async function createNotification(
  transaction: Prisma.TransactionClient,
  notification: NotificationWrite,
) {
  return transaction.notification.create({ data: notification });
}

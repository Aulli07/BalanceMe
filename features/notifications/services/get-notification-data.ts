"server-only";

import prisma from "@/lib/prisma";
import type { Notification } from "@/shared/types/domain";

export async function getNotificationData(
  businessId: string,
): Promise<Notification[]> {
  const records = await prisma.notification.findMany({
    where: { businessId },
    orderBy: { createdAt: "desc" },
  });

  return records.map((record) => ({
    id: record.id,
    businessId: record.businessId,
    title: record.title,
    detail: record.detail,
    category: record.category,
    unread: record.unread,
    createdAt: record.createdAt.toISOString(),
    transactionId: record.transactionId ?? undefined,
    customerId: record.customerId ?? undefined,
  }));
}

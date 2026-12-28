import "server-only";

import prisma from "@/lib/prisma";

export function getActiveBusinessFromDatabase(ownerId: string) {
  return prisma.business.findFirst({
    where: { ownerId },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
  });
}

export function getCustomerInBusinessFromDatabase(
  businessId: string,
  customerId: string,
) {
  return prisma.customer.findFirst({
    where: { id: customerId, businessId },
    select: { id: true, name: true },
  });
}

export function getTransactionInBusinessFromDatabase(
  businessId: string,
  transactionId: string,
) {
  return prisma.transaction.findFirst({
    where: { id: transactionId, businessId },
    select: { id: true, customerId: true, type: true },
  });
}

import "server-only";

import prisma from "@/lib/prisma";
import { formatNaira } from "@/shared/utils/format-naira";

// The daily cron is idempotent: each overdue sale has one stable event key.
export async function createOverdueNotifications() {
  const now = new Date();
  const sales = await prisma.transaction.findMany({
    where: {
      type: { in: ["sale", "sale_repayment"] },
      sale: { is: { dueAt: { lte: now } } },
    },
    select: {
      id: true,
      businessId: true,
      customerId: true,
      customer: { select: { name: true } },
      sale: {
        select: {
          description: true,
          productPrice: true,
          amountPaid: true,
        },
      },
      allocatedPayments: { select: { debtAmountPaid: true } },
    },
  });

  const overdueNotifications = sales.flatMap((transaction) => {
    if (!transaction.sale) return [];

    const repaid = transaction.allocatedPayments.reduce(
      (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
      0,
    );
    const outstanding =
      transaction.sale.productPrice.toNumber() -
      transaction.sale.amountPaid.toNumber() -
      repaid;
    if (outstanding <= 0) return [];

    return [{
      businessId: transaction.businessId,
      title: "Sale debt is overdue",
      detail: `${transaction.customer.name} still owes ${formatNaira(outstanding)} for ${transaction.sale.description}.`,
      category: "Owed" as const,
      transactionId: transaction.id,
      customerId: transaction.customerId,
      eventKey: `overdue-sale:${transaction.id}`,
    }];
  });

  if (overdueNotifications.length === 0) return 0;

  const result = await prisma.notification.createMany({
    data: overdueNotifications,
    skipDuplicates: true,
  });
  return result.count;
}

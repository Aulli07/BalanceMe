import "server-only";

import prisma from "@/lib/prisma";
import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";
import type { CustomerListItem } from "../types/customer-list";

export async function getCustomerListData(
  businessId: string,
): Promise<CustomerListItem[]> {
  const customers = await prisma.customer.findMany({
    where: { businessId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      businessId: true,
      name: true,
      pinned: true,
      phone: true,
      email: true,
      avatarUrl: true,
      reminderDate: true,
      reminderNote: true,
      lastRemindedChannel: true,
      lastRemindedAt: true,
      createdAt: true,
      updatedAt: true,
      transactions: {
        where: { type: { in: ["sale", "sale_repayment"] } },
        select: {
          createdAt: true,
          sale: {
            select: {
              productPrice: true,
              amountPaid: true,
            },
          },
          allocatedPayments: {
            select: { debtAmountPaid: true },
          },
        },
      },
    },
  });

  return customers.map((customer) => {
    let owedAmount = 0;
    let oldestOutstandingAt: string | null = null;

    for (const transaction of customer.transactions) {
      if (!transaction.sale) continue;

      const allocatedAmount = transaction.allocatedPayments.reduce(
        (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
        0,
      );
      const outstandingAmount = getOutstandingAmount(
        transaction.sale.productPrice.toNumber(),
        transaction.sale.amountPaid.toNumber(),
        allocatedAmount,
      );

      if (outstandingAmount === 0) continue;

      owedAmount += outstandingAmount;
      const createdAt = transaction.createdAt.toISOString();
      if (!oldestOutstandingAt || createdAt < oldestOutstandingAt) {
        oldestOutstandingAt = createdAt;
      }
    }

    return {
      id: customer.id,
      businessId: customer.businessId,
      name: customer.name,
      pinned: customer.pinned,
      phone: customer.phone ?? undefined,
      email: customer.email ?? undefined,
      avatarUrl: customer.avatarUrl ?? undefined,
      reminder: customer.reminderDate
        ? {
            date: customer.reminderDate.toISOString(),
            note: customer.reminderNote ?? undefined,
          }
        : undefined,
      lastReminded:
        customer.lastRemindedAt && customer.lastRemindedChannel
          ? {
              channel: customer.lastRemindedChannel,
              at: customer.lastRemindedAt.toISOString(),
            }
          : undefined,
      createdAt: customer.createdAt.toISOString(),
      updatedAt: customer.updatedAt.toISOString(),
      owedAmount,
      oldestOutstandingAt,
      saleCount: customer.transactions.length,
    };
  });
}

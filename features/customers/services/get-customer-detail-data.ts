import "server-only";

import prisma from "@/lib/prisma";
import type { Customer } from "@/shared/types/domain";
import {
  buildCustomerTransactionHistory,
  calculateCustomerMonthlyActivity,
  calculateCustomerStats,
  type CustomerDetailCalculationTransaction,
} from "../selectors/customer-detail-summary";
import type { CustomerDetailData } from "../types/types";

export async function getCustomerDetailData(
  businessId: string,
  customerId: string,
): Promise<CustomerDetailData | null> {
  const record = await prisma.customer.findFirst({
    where: { id: customerId, businessId },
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
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          type: true,
          note: true,
          amountReceived: true,
          createdAt: true,
          sale: {
            select: {
              description: true,
              productPrice: true,
              amountPaid: true,
            },
          },
          allocations: {
            select: {
              saleTransactionId: true,
              debtAmountPaid: true,
              saleTransaction: {
                select: { sale: { select: { description: true } } },
              },
            },
          },
          allocatedPayments: {
            select: { debtAmountPaid: true },
          },
        },
      },
    },
  });

  if (!record) return null;

  const customer: Customer = {
    id: record.id,
    businessId: record.businessId,
    name: record.name,
    pinned: record.pinned,
    phone: record.phone ?? undefined,
    email: record.email ?? undefined,
    avatarUrl: record.avatarUrl ?? undefined,
    reminder: record.reminderDate
      ? {
          date: record.reminderDate.toISOString(),
          note: record.reminderNote ?? undefined,
        }
      : undefined,
    lastReminded:
      record.lastRemindedAt && record.lastRemindedChannel
        ? {
            channel: record.lastRemindedChannel,
            at: record.lastRemindedAt.toISOString(),
          }
        : undefined,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };

  const transactions: CustomerDetailCalculationTransaction[] =
    record.transactions.map((transaction) => ({
      id: transaction.id,
      type: transaction.type,
      note: transaction.note ?? undefined,
      amountReceived: transaction.amountReceived?.toNumber(),
      createdAt: transaction.createdAt.toISOString(),
      sale: transaction.sale
        ? {
            description: transaction.sale.description,
            productPrice: transaction.sale.productPrice.toNumber(),
            amountPaid: transaction.sale.amountPaid.toNumber(),
          }
        : undefined,
      allocations: transaction.allocations.map((allocation) => ({
        saleTransactionId: allocation.saleTransactionId,
        debtAmountPaid: allocation.debtAmountPaid.toNumber(),
        purchaseDescription:
          allocation.saleTransaction.sale?.description ?? "Purchase",
      })),
      allocatedPayments: transaction.allocatedPayments.map((allocation) => ({
        debtAmountPaid: allocation.debtAmountPaid.toNumber(),
      })),
    }));

  return {
    customer,
    stats: calculateCustomerStats(transactions),
    months: calculateCustomerMonthlyActivity(transactions),
    transactions: buildCustomerTransactionHistory(transactions),
  };
}

import "server-only";

import prisma from "@/lib/prisma";

export function getDashboardData(businessId: string) {
  return prisma.business.findUnique({
    where: { id: businessId },
    select: {
      id: true,
      name: true,
      currency: true,
      owner: {
        select: { name: true },
      },
      customers: {
        select: {
          id: true,
          name: true,
          pinned: true,
          phone: true,
          avatarUrl: true,
          createdAt: true,
        },
      },
      transactions: {
        where: { type: { in: ["sale", "sale_repayment"] } },
        select: {
          id: true,
          customerId: true,
          type: true,
          createdAt: true,
          sale: {
            select: {
              description: true,
              productPrice: true,
              amountPaid: true,
              dueAt: true,
            },
          },
          allocatedPayments: {
            select: { debtAmountPaid: true },
          },
        },
      },
    },
  });
}

// UNDERSTAND WHAT THIS IS
export type DashboardData = NonNullable<
  Awaited<ReturnType<typeof getDashboardData>>
>;

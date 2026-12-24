import "server-only";

import prisma from "@/lib/prisma";
import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";

export type CustomerListItem = {
  id: string;
  name: string;
  pinned: boolean;
  avatarUrl: string | null;
  createdAt: string;
  owedAmount: number;
  oldestOutstandingAt: string | null;
  saleTransactionCount: number;
};

export async function getCustomerData(
  businessId: string,
): Promise<CustomerListItem[]> {
  const customers = await prisma.customer.findMany({
    where: { businessId },
    select: {
      id: true,
      name: true,
      pinned: true,
      avatarUrl: true,
      createdAt: true,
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
            select: {
              debtAmountPaid: true,
            },
          },
        },
      },
    },
  });

  return customers.map((customer) => {
    let owedAmount = 0;
    let oldestOutstandingAt: string | null = null;

    for (const transaction of customer.transactions) {
      const sale = transaction.sale;
      if (!sale) continue;

      const allocatedAmount = transaction.allocatedPayments.reduce(
        (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
        0,
      );
      const outstandingAmount = getOutstandingAmount(
        sale.productPrice.toNumber(),
        sale.amountPaid.toNumber(),
        allocatedAmount,
      );
      if (outstandingAmount === 0) continue;

      owedAmount += outstandingAmount;

      const createdAt = transaction.createdAt.toISOString();
      if (
        !oldestOutstandingAt ||
        new Date(createdAt).getTime() < new Date(oldestOutstandingAt).getTime()
      ) {
        oldestOutstandingAt = createdAt;
      }
    }

    return {
      id: customer.id,
      name: customer.name,
      pinned: customer.pinned,
      avatarUrl: customer.avatarUrl,
      createdAt: customer.createdAt.toISOString(),
      owedAmount: Number(owedAmount.toFixed(2)),
      oldestOutstandingAt,
      saleTransactionCount: customer.transactions.length,
    };
  });
}


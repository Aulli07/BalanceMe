import "server-only";

import prisma from "@/lib/prisma";
import {
  calculateCustomerListOwedAmount,
  countCustomerSales,
  type CustomerListSaleRecord,
} from "../selectors/customer-list-summary";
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
    const transactions: CustomerListSaleRecord[] = customer.transactions.map(
      (transaction) => ({
        sale: transaction.sale
          ? {
              productPrice: transaction.sale.productPrice.toNumber(),
              amountPaid: transaction.sale.amountPaid.toNumber(),
            }
          : null,
        allocatedPayments: transaction.allocatedPayments.map((allocation) => ({
          debtAmountPaid: allocation.debtAmountPaid.toNumber(),
        })),
      }),
    );

    return {
      id: customer.id,
      businessId: customer.businessId,
      name: customer.name,
      pinned: customer.pinned,
      phone: customer.phone ?? undefined,
      email: customer.email ?? undefined,
      avatarUrl: customer.avatarUrl ?? undefined,
      createdAt: customer.createdAt.toISOString(),
      updatedAt: customer.updatedAt.toISOString(),
      owedAmount: calculateCustomerListOwedAmount(transactions),
      saleCount: countCustomerSales(transactions),
    };
  });
}

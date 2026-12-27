"server-only";

import prisma from "@/lib/prisma";
import type { Customer, SaleTransaction } from "@/shared/types/domain";

export type AddEntryData = {
  customers: Customer[];
  outstandingPurchases: SaleTransaction[];
};

export async function getAddEntryData(
  ownerId: string,
): Promise<AddEntryData | null> {
  const business = await prisma.business.findFirst({
    where: { ownerId },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) return null;

  const records = await prisma.customer.findMany({
    where: { businessId: business.id },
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
    },
  });

  const customers: Customer[] = records.map((customer) => ({
    id: customer.id,
    businessId: customer.businessId,
    name: customer.name,
    pinned: customer.pinned,
    phone: customer.phone ?? undefined,
    email: customer.email ?? undefined,
    avatarUrl: customer.avatarUrl ?? undefined,
    createdAt: customer.createdAt.toISOString(),
    updatedAt: customer.updatedAt.toISOString(),
  }));

  const sales = await prisma.transaction.findMany({
    where: {
      businessId: business.id,
      type: { in: ["sale", "sale_repayment"] },
      sale: { isNot: null },
    },
    select: {
      id: true,
      businessId: true,
      customerId: true,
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
  });

  const outstandingPurchases: SaleTransaction[] = sales
    .filter((sale) => sale.sale)
    .map((sale) => {
      const allocatedAmount = sale.allocatedPayments.reduce(
        (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
        0,
      );
      const productPrice = sale.sale!.productPrice.toNumber();
      const originalAmountPaid = sale.sale!.amountPaid.toNumber();

      return {
        id: sale.id,
        businessId: sale.businessId,
        customerId: sale.customerId,
        type: "sale" as const,
        createdAt: sale.createdAt.toISOString(),
        sale: {
          description: sale.sale!.description,
          productPrice,
          amountPaid: originalAmountPaid + allocatedAmount,
          dueAt: sale.sale!.dueAt.toISOString(),
        },
      };
    })
    .filter(
      (sale) => sale.sale.productPrice > sale.sale.amountPaid,
    );

  return { customers, outstandingPurchases };
}

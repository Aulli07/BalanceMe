import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";

export async function getCustomerOutstandingDebt(
  transaction: Prisma.TransactionClient,
  businessId: string,
  customerId: string,
) {
  const sales = await transaction.transaction.findMany({
    where: {
      businessId,
      customerId,
      type: { in: ["sale", "sale_repayment"] },
      sale: { isNot: null },
    },
    select: {
      sale: { select: { productPrice: true, amountPaid: true } },
      allocatedPayments: { select: { debtAmountPaid: true } },
    },
  });

  return sales.reduce((total, sale) => {
    if (!sale.sale) return total;
    const allocated = sale.allocatedPayments.reduce(
      (sum, allocation) => sum + allocation.debtAmountPaid.toNumber(),
      0,
    );
    return (
      total +
      Math.max(
        0,
        sale.sale.productPrice.toNumber() -
          sale.sale.amountPaid.toNumber() -
          allocated,
      )
    );
  }, 0);
}

export async function getAllocations(
  businessId: string,
  customerId: string,
  selectedSaleIds: string[],
  amountRepaid: number,
  transactionClient?: Prisma.TransactionClient,
) {
  const saleIds = [...new Set(selectedSaleIds)];

  const client = transactionClient ?? prisma;
  const sales = await client.transaction.findMany({
    where: {
      id: { in: saleIds },
      businessId,
      customerId,
      type: { in: ["sale", "sale_repayment"] },
      sale: { isNot: null },
    },
    select: {
      id: true,
      sale: { select: { productPrice: true, amountPaid: true } },
      allocatedPayments: {
        select: { debtAmountPaid: true },
      },
    },
  });
  if (sales.length !== saleIds.length) {
    return { error: "One or more selected purchases could not be found." };
  }

  let remaining = amountRepaid;
  const allocations: { saleTransactionId: string; debtAmountPaid: string }[] =
    [];
  const salesById = new Map(sales.map((sale) => [sale.id, sale]));

  for (const saleId of saleIds) {
    if (remaining <= 0) break;
    const sale = salesById.get(saleId);
    if (!sale) continue;

    const outstanding =
      sale.sale!.productPrice.toNumber() -
      sale.sale!.amountPaid.toNumber() -
      sale.allocatedPayments.reduce(
        (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
        0,
      );
    if (outstanding <= 0) continue;

    const debtAmountPaid = Math.min(outstanding, remaining);
    allocations.push({
      saleTransactionId: sale.id,
      debtAmountPaid: debtAmountPaid.toFixed(2),
    });
    remaining -= debtAmountPaid;
  }

  if (remaining > 0.004) {
    return {
      error: `Repayment exceeds the selected purchases' balance by \u20A6${remaining.toLocaleString("en-NG", { maximumFractionDigits: 2 })}.`,
    };
  }

  return { allocations };
}

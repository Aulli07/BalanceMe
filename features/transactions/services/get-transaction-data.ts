import "server-only";

import prisma from "@/lib/prisma";
import { TransactionData, TransactionDataBase } from "../types/txn-data-types";


export async function getTransactionData(
  businessId: string,
): Promise<TransactionData[]> {
  const transactions = await prisma.transaction.findMany({
    where: { businessId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      businessId: true,
      customerId: true,
      type: true,
      note: true,
      amountReceived: true,
      createdAt: true,
      customer: {
        select: {
          id: true,
          name: true,
          avatarUrl: true,
        },
      },
      sale: {
        select: {
          description: true,
          productPrice: true,
          amountPaid: true,
          dueAt: true,
        },
      },
      allocations: {
        select: {
          saleTransactionId: true,
          debtAmountPaid: true,
        },
      },
      allocatedPayments: {
        select: { debtAmountPaid: true },
      },
    },
  });

  return transactions.map((transaction): TransactionData => {
    const base: TransactionDataBase = {
      id: transaction.id,
      businessId: transaction.businessId,
      customerId: transaction.customerId,
      createdAt: transaction.createdAt.toISOString(),
      note: transaction.note,
      customer: transaction.customer,
      allocations: transaction.allocations.map((allocation) => ({
        saleTransactionId: allocation.saleTransactionId,
        debtAmountPaid: allocation.debtAmountPaid.toNumber(),
      })),
    };

    if (transaction.type === "repayment") {
      if (transaction.amountReceived === null) {
        throw new Error(`Repayment transaction ${transaction.id} has no amount received.`);
      }

      return {
        ...base,
        type: "repayment",
        amountReceived: transaction.amountReceived.toNumber(),
      };
    }

    if (!transaction.sale) {
      throw new Error(`Sale transaction ${transaction.id} has no sale details.`);
    }

    const sale = {
      description: transaction.sale.description,
      productPrice: transaction.sale.productPrice.toNumber(),
      amountPaid: transaction.sale.amountPaid.toNumber(),
      dueAt: transaction.sale.dueAt.toISOString(),
    };
    const allocatedPayments = transaction.allocatedPayments.map((allocation) => ({
      debtAmountPaid: allocation.debtAmountPaid.toNumber(),
    }));

    if (transaction.type === "sale") {
      return {
        ...base,
        type: "sale",
        sale,
        allocatedPayments,
      };
    }

    if (transaction.amountReceived === null) {
      throw new Error(`Sale-repayment transaction ${transaction.id} has no amount received.`);
    }

    return {
      ...base,
      type: "sale_repayment",
      sale,
      amountReceived: transaction.amountReceived.toNumber(),
      allocatedPayments,
    };
  });
}

import "server-only";

import prisma from "@/lib/prisma";
import type { Customer } from "@/shared/types/domain";
import type {
  CustomerDetailTransactionItem,
  CustomerTransactionBreakdown,
} from "../types/customer-detail";
import type { CustomerDetailData } from "../types/types";

const monthLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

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
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };

  let balance = 0;
  let paidTotalAmount = 0;
  let owesNowAmount = 0;
  const transactionItems: CustomerDetailTransactionItem[] = [];
  const monthlyCounts = new Map<string, number>();

  for (const transaction of record.transactions) {
    const allocations = transaction.allocations.map((allocation) => ({
      saleTransactionId: allocation.saleTransactionId,
      debtAmountPaid: allocation.debtAmountPaid.toNumber(),
      purchaseDescription:
        allocation.saleTransaction.sale?.description ?? "Purchase",
    }));
    const repaymentTotal = allocations.reduce(
      (total, allocation) => total + allocation.debtAmountPaid,
      0,
    );
    const sale = transaction.sale
      ? {
          description: transaction.sale.description,
          productPrice: transaction.sale.productPrice.toNumber(),
          amountPaid: transaction.sale.amountPaid.toNumber(),
        }
      : undefined;
    const newSaleOwed = sale
      ? Math.max(0, sale.productPrice - sale.amountPaid)
      : 0;
    const allocatedToSale = transaction.allocatedPayments.reduce(
      (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
      0,
    );
    const balanceBefore = balance;
    const transactionChange =
      transaction.type === "repayment"
        ? -repaymentTotal
        : newSaleOwed -
          (transaction.type === "sale_repayment" ? allocatedToSale : 0);
    balance = Math.max(0, balance + transactionChange);
    const saleOutstanding = sale
      ? Math.max(0, sale.productPrice - sale.amountPaid - allocatedToSale)
      : 0;

    if (sale) {
      owesNowAmount += Math.max(
        0,
        sale.productPrice - sale.amountPaid - allocatedToSale,
      );
    }
    paidTotalAmount +=
      transaction.type === "sale"
        ? (sale?.amountPaid ?? 0)
        : (transaction.amountReceived?.toNumber() ?? 0);

    const createdAt = transaction.createdAt.toISOString();
    const date = new Date(transaction.createdAt);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    monthlyCounts.set(monthKey, (monthlyCounts.get(monthKey) ?? 0) + 1);

    const breakdown: CustomerTransactionBreakdown = {
      transactionType: transaction.type,
      sale,
      balanceBefore,
      balanceAfter: balance,
      allocations,
      repaymentTotal,
      newSaleOwed,
    };
    transactionItems.push({
      id: transaction.id,
      type: transaction.type,
      title:
        transaction.type === "repayment"
          ? "Repayment received"
          : transaction.type === "sale"
            ? "Sale"
            : "Sale and repayment",
      description:
        transaction.type === "repayment"
          ? (transaction.note ?? "Repayment received")
          : (sale?.description ?? "Sale"),
      amount:
        transaction.type === "sale"
          ? (sale?.amountPaid ?? 0)
          : (transaction.amountReceived?.toNumber() ?? 0),
      createdAt,
      paymentStatus:
        transaction.type === "repayment"
          ? "Received"
          : saleOutstanding === 0
            ? "Settled"
            : "Partially paid",
      breakdown,
    });
  }

  const now = new Date();
  const months = [];
  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    months.push({
      month: monthLabels[date.getMonth()],
      count: monthlyCounts.get(monthKey) ?? 0,
    });
  }

  const transactionCount = transactionItems.length;
  return {
    customer,
    stats: { paidTotalAmount, transactionCount, owesNowAmount },
    months,
    transactions: transactionItems.reverse(),
  };
}

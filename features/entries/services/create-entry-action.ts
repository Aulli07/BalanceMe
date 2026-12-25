"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  createEntrySchema,
  type RepaymentEntryInput,
  type SaleEntryInput,
  type SaleRepaymentEntryInput,
} from "../types/create-entry-schema";

export async function createEntryAction(input: unknown) {
  console.log("createEntryAction called with input:", input);
  const parsedInput = createEntrySchema.safeParse(input);
  if (!parsedInput.success) {
    return {
      error:
        parsedInput.error.issues[0]?.message ?? "Enter valid entry details.",
    };
  }
  const entry = parsedInput.data;

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in to add an entry." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  
  if (!business) return { error: "Set up a business before adding entries." };

  const customer = await prisma.customer.findFirst({
    where: { id: entry.customerId, businessId: business.id },
    select: { id: true },
  });
  if (!customer) return { error: "This customer does not belong to your business." };

  if (entry.mode === "sale") {
    return createSale(business.id, customer.id, entry);
  }

  if (entry.mode === "repayment") {
    return createRepayment(business.id, customer.id, entry);
  }

  return createSaleRepayment(business.id, customer.id, entry);
}

async function createSale(
  businessId: string,
  customerId: string,
  input: SaleEntryInput,
) {
  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "sale",
      sale: {
        create: {
          description: input.description,
          productPrice: input.productPrice.toFixed(2),
          amountPaid: input.amountPaid.toFixed(2),
        },
      },
    },
  });

  revalidateEntryPages();
  return { error: null };
}

async function createRepayment(
  businessId: string,
  customerId: string,
  input: RepaymentEntryInput,
) {
  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    input.amountRepaid,
  );
  if ("error" in result) return result;

  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "repayment",
      amountReceived: input.amountRepaid.toFixed(2),
      allocations: {
        create: result.allocations,
      },
    },
  });

  revalidateEntryPages();
  return { error: null };
}

async function createSaleRepayment(
  businessId: string,
  customerId: string,
  input: SaleRepaymentEntryInput,
) {
  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    input.amountRepaid,
  );
  if ("error" in result) return result;

  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "sale_repayment",
      amountReceived: (input.amountPaid + input.amountRepaid).toFixed(2),
      sale: {
        create: {
          description: input.description,
          productPrice: input.productPrice.toFixed(2),
          amountPaid: input.amountPaid.toFixed(2),
        },
      },
      allocations: {
        create: result.allocations,
      },
    },
  });

  revalidateEntryPages();
  return { error: null };
}

async function getAllocations(
  businessId: string,
  customerId: string,
  selectedSaleIds: string[],
  amountRepaid: number,
) {
  const saleIds = [...new Set(selectedSaleIds)];

  const sales = await prisma.transaction.findMany({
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

function revalidateEntryPages() {
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/customers");
  revalidatePath("/add-entry");
}

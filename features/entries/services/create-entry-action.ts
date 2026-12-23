"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export type CreateEntryInput = {
  customerId: string;
  mode: "sale" | "repayment" | "sale_repayment";
  description?: string;
  productPrice?: number;
  amountPaid?: number;
  amountRepaid?: number;
  selectedSaleIds?: string[];
};

export async function createEntryAction(input: CreateEntryInput) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in to add an entry." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  
  if (!business) return { error: "Set up a business before adding entries." };

  if (!input.customerId) return { error: "Select a customer." };

  const customer = await prisma.customer.findFirst({
    where: { id: input.customerId, businessId: business.id },
    select: { id: true },
  });
  if (!customer) return { error: "This customer does not belong to your business." };

  if (input.mode === "sale") {
    return createSale(business.id, customer.id, input);
  }

  if (input.mode === "repayment") {
    return createRepayment(business.id, customer.id, input);
  }

  return createSaleRepayment(business.id, customer.id, input);
}

async function createSale(
  businessId: string,
  customerId: string,
  input: CreateEntryInput,
) {
  const description = input.description?.trim();
  const productPrice = Number(input.productPrice);
  const amountPaid = Number(input.amountPaid ?? 0);

  if (!description) return { error: "Add a description for this sale." };
  if (/^\d+$/.test(description)) {
    return { error: "Description cannot contain only numbers." };
  }
  if (!Number.isFinite(productPrice) || productPrice <= 0) {
    return { error: "Enter a valid product price greater than zero." };
  }
  if (!Number.isFinite(amountPaid) || amountPaid < 0) {
    return { error: "Amount paid must be zero or more." };
  }
  if (amountPaid >= productPrice) {
    return { error: "Amount paid must be less than the product price." };
  }

  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "sale",
      sale: {
        create: {
          description,
          productPrice: productPrice.toFixed(2),
          amountPaid: amountPaid.toFixed(2),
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
  input: CreateEntryInput,
) {
  const amountRepaid = Number(input.amountRepaid);
  if (!Number.isFinite(amountRepaid) || amountRepaid <= 0) {
    return { error: "Enter a repayment amount greater than zero." };
  }

  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    amountRepaid,
  );
  if ("error" in result) return result;

  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "repayment",
      amountReceived: amountRepaid.toFixed(2),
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
  input: CreateEntryInput,
) {
  const description = input.description?.trim();
  const productPrice = Number(input.productPrice);
  const amountPaid = Number(input.amountPaid ?? 0);
  const amountRepaid = Number(input.amountRepaid);

  if (!description) return { error: "Add a description for this sale." };
  if (/^\d+$/.test(description)) {
    return { error: "Description cannot contain only numbers." };
  }
  if (!Number.isFinite(productPrice) || productPrice <= 0) {
    return { error: "Enter a valid product price greater than zero." };
  }
  if (!Number.isFinite(amountPaid) || amountPaid < 0) {
    return { error: "Amount paid must be zero or more." };
  }
  if (amountPaid >= productPrice) {
    return { error: "Amount paid must be less than the product price." };
  }
  if (!Number.isFinite(amountRepaid) || amountRepaid <= 0) {
    return { error: "Enter a repayment amount greater than zero." };
  }

  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    amountRepaid,
  );
  if ("error" in result) return result;

  await prisma.transaction.create({
    data: {
      businessId,
      customerId,
      type: "sale_repayment",
      amountReceived: (amountPaid + amountRepaid).toFixed(2),
      sale: {
        create: {
          description,
          productPrice: productPrice.toFixed(2),
          amountPaid: amountPaid.toFixed(2),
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
  selectedSaleIds: string[] | undefined,
  amountRepaid: number,
) {
  const saleIds = [...new Set(selectedSaleIds ?? [])];
  if (saleIds.length === 0) {
    return { error: "Select at least one outstanding purchase to repay." };
  }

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

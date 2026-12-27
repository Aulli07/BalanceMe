"use server";

import { headers } from "next/headers";

import { DEFAULT_SALE_DUE_DAYS } from "@/features/notifications/constants";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { formatNaira } from "@/shared/utils/format-naira";
import {
  createEntrySchema,
  type RepaymentEntryInput,
  type SaleEntryInput,
  type SaleRepaymentEntryInput,
} from "../types/create-entry-schema";
import { getAllocations } from "./entry-writes";
import { saveEntryWithNotification } from "./entry-save";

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
    select: { id: true, name: true },
  });
  if (!customer)
    return { error: "This customer does not belong to your business." };

  if (entry.mode === "sale") {
    return createSale(business.id, customer.id, customer.name, entry);
  }

  if (entry.mode === "repayment") {
    return createRepayment(business.id, customer.id, customer.name, entry);
  }

  return createSaleRepayment(business.id, customer.id, customer.name, entry);
}

async function createSale(
  businessId: string,
  customerId: string,
  customerName: string,
  input: SaleEntryInput,
) {
  const createdAt = new Date();
  const dueAt = new Date(
    createdAt.getTime() + DEFAULT_SALE_DUE_DAYS * 24 * 60 * 60 * 1000,
  );

  return saveEntryWithNotification({
    businessId,
    customerId,
    customerName,
    title: "Sale recorded",
    detail: `${customerName} has a new sale for ${formatNaira(input.productPrice)}.`,
    category: "Owed",
    data: {
      businessId,
      customerId,
      type: "sale",
      createdAt,
      sale: {
        create: {
          description: input.description,
          productPrice: input.productPrice.toFixed(2),
          amountPaid: input.amountPaid.toFixed(2),
          dueAt,
        },
      },
    },
  });
}

async function createRepayment(
  businessId: string,
  customerId: string,
  customerName: string,
  input: RepaymentEntryInput,
) {
  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    input.amountRepaid,
  );
  if ("error" in result) return result;

  return saveEntryWithNotification({
    businessId,
    customerId,
    customerName,
    title: "Repayment recorded",
    detail: `${customerName} paid ${formatNaira(input.amountRepaid)} toward outstanding debt.`,
    category: "Paid",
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
}

async function createSaleRepayment(
  businessId: string,
  customerId: string,
  customerName: string,
  input: SaleRepaymentEntryInput,
) {
  const result = await getAllocations(
    businessId,
    customerId,
    input.selectedSaleIds,
    input.amountRepaid,
  );
  if ("error" in result) return result;

  const createdAt = new Date();
  const dueAt = new Date(
    createdAt.getTime() + DEFAULT_SALE_DUE_DAYS * 24 * 60 * 60 * 1000,
  );

  return saveEntryWithNotification({
    businessId,
    customerId,
    customerName,
    title: "Sale and repayment recorded",
    detail: `${customerName} has a sale for ${formatNaira(input.productPrice)} and paid ${formatNaira(input.amountPaid + input.amountRepaid)}.`,
    category: "Paid",
    data: {
      businessId,
      customerId,
      type: "sale_repayment",
      amountReceived: (input.amountPaid + input.amountRepaid).toFixed(2),
      createdAt,
      sale: {
        create: {
          description: input.description,
          productPrice: input.productPrice.toFixed(2),
          amountPaid: input.amountPaid.toFixed(2),
          dueAt,
        },
      },
      allocations: {
        create: result.allocations,
      },
    },
  });
}

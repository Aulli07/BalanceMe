"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { createEntrySchema } from "@/features/entries/types/create-entry-schema";
import { getAllocations } from "@/features/entries/services/entry-writes";

async function getActiveBusinessId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  return prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
}

export async function deleteTransactionAction(transactionId: string) {
  const business = await getActiveBusinessId();
  if (!business) return { error: "Please sign in again." };

  const transaction = await prisma.transaction.findFirst({
    where: { id: transactionId, businessId: business.id },
    select: { id: true },
  });
  if (!transaction) return { error: "Transaction not found." };

  await prisma.transaction.delete({ where: { id: transaction.id } });
  revalidateTransactionPages();
  return { error: null };
}

export async function updateTransactionAction(
  transactionId: string,
  input: unknown,
) {
  const parsed = createEntrySchema.safeParse(input);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Enter valid entry details.",
    };
  }

  const business = await getActiveBusinessId();
  if (!business) return { error: "Please sign in again." };

  const entry = parsed.data;
  const existing = await prisma.transaction.findFirst({
    where: { id: transactionId, businessId: business.id },
    select: { id: true, customerId: true, type: true },
  });
  if (!existing) return { error: "Transaction not found." };

  if (existing.customerId !== entry.customerId) {
    return { error: "The transaction customer cannot be changed." };
  }

  await prisma.$transaction(async (transaction) => {
    await transaction.repaymentAllocation.deleteMany({
      where: { transactionId: existing.id },
    });

    if (entry.mode === "sale") {
      await transaction.transaction.update({
        where: { id: existing.id },
        data: {
          type: "sale",
          amountReceived: null,
          sale: {
            update: {
              description: entry.description,
              productPrice: entry.productPrice.toFixed(2),
              amountPaid: entry.amountPaid.toFixed(2),
            },
          },
        },
      });
    } else if (entry.mode === "repayment") {
      const result = await getAllocations(
        business.id,
        existing.customerId,
        entry.selectedSaleIds,
        entry.amountRepaid,
        transaction,
      );
      if ("error" in result) throw new Error(result.error);

      await transaction.transaction.update({
        where: { id: existing.id },
        data: {
          type: "repayment",
          amountReceived: entry.amountRepaid.toFixed(2),
          sale: { delete: true },
          allocations: { create: result.allocations },
        },
      });
    } else {
      const result = await getAllocations(
        business.id,
        existing.customerId,
        entry.selectedSaleIds,
        entry.amountRepaid,
        transaction,
      );
      if ("error" in result) throw new Error(result.error);

      await transaction.transaction.update({
        where: { id: existing.id },
        data: {
          type: "sale_repayment",
          amountReceived: (entry.amountPaid + entry.amountRepaid).toFixed(2),
          sale: {
            update: {
              description: entry.description,
              productPrice: entry.productPrice.toFixed(2),
              amountPaid: entry.amountPaid.toFixed(2),
            },
          },
          allocations: { create: result.allocations },
        },
      });
    }
  });

  revalidateTransactionPages();
  return { error: null };
}

function revalidateTransactionPages() {
  revalidatePath("/transactions");
  revalidatePath("/dashboard");
  revalidatePath("/customers");
  revalidatePath("/add-entry");
  revalidatePath("/notifications");
}

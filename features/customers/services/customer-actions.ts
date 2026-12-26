"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { customerInputSchema } from "../types/customer-input";

async function getBusinessId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in.", businessId: null };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) {
    return { error: "Set up a business before managing customers.", businessId: null };
  }

  return { error: null, businessId: business.id };
}

function revalidateCustomerPages(customerId?: string) {
  revalidatePath("/customers");
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/notifications");
  if (customerId) revalidatePath(`/customers/${customerId}`);
}

export async function updateCustomerAction(
  customerId: string,
  input: unknown,
) {
  const parsedId = z.string().min(1).safeParse(customerId);
  if (!parsedId.success) return { error: "Select a valid customer." };

  const parsedInput = customerInputSchema.safeParse(input);
  if (!parsedInput.success) {
    return {
      error:
        parsedInput.error.issues[0]?.message ?? "Enter valid customer details.",
    };
  }

  const { error, businessId } = await getBusinessId();
  if (error || !businessId) return { error };

  const customer = await prisma.customer.findFirst({
    where: { id: parsedId.data, businessId },
    select: { id: true },
  });
  if (!customer) return { error: "Customer not found." };

  const duplicate = await prisma.customer.findFirst({
    where: {
      businessId,
      id: { not: customer.id },
      name: { equals: parsedInput.data.name, mode: "insensitive" },
    },
    select: { id: true },
  });
  if (duplicate) return { error: "A customer with this name already exists." };

  await prisma.customer.update({
    where: { id: customer.id },
    data: {
      name: parsedInput.data.name,
      phone: parsedInput.data.phone || null,
      email: parsedInput.data.email || null,
    },
  });

  revalidateCustomerPages(customer.id);
  return { error: null };
}

export async function setCustomerPinnedAction(
  customerId: string,
  pinned: boolean,
) {
  const parsedId = z.string().min(1).safeParse(customerId);
  const parsedPinned = z.boolean().safeParse(pinned);
  if (!parsedId.success || !parsedPinned.success) {
    return { error: "Invalid customer update." };
  }

  const { error, businessId } = await getBusinessId();
  if (error || !businessId) return { error };

  const result = await prisma.customer.updateMany({
    where: { id: parsedId.data, businessId },
    data: { pinned: parsedPinned.data },
  });
  if (result.count === 0) return { error: "Customer not found." };

  revalidateCustomerPages(parsedId.data);
  return { error: null };
}

export async function deleteCustomerAction(customerId: string) {
  const parsedId = z.string().min(1).safeParse(customerId);
  if (!parsedId.success) return { error: "Select a valid customer." };

  const { error, businessId } = await getBusinessId();
  if (error || !businessId) return { error };

  const customer = await prisma.customer.findFirst({
    where: { id: parsedId.data, businessId },
    select: {
      id: true,
      transactions: { select: { id: true } },
    },
  });
  if (!customer) return { error: "Customer not found." };

  const transactionIds = customer.transactions.map(
    (transaction) => transaction.id,
  );

  await prisma.$transaction(async (transaction) => {
    if (transactionIds.length > 0) {
      await transaction.repaymentAllocation.deleteMany({
        where: {
          OR: [
            { transactionId: { in: transactionIds } },
            { saleTransactionId: { in: transactionIds } },
          ],
        },
      });
    }
    await transaction.customer.delete({
      where: { id: customer.id },
    });
  });

  revalidateCustomerPages(customer.id);
  return { error: null };
}

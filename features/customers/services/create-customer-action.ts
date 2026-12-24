"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { customerInputSchema, type AddCustomerInput } from "../types/customer-input";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function createCustomerAction(input: AddCustomerInput) {
  const parsedInput = customerInputSchema.safeParse(input);
  if (!parsedInput.success) {
    return {
      error:
        parsedInput.error.issues[0]?.message ?? "Enter valid customer details.",
    };
  }
  const customerInput = parsedInput.data;

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in to add a customer." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) return { error: "Set up a business before adding customers." };

  const name = customerInput.name;
  const duplicate = await prisma.customer.findFirst({
    where: {
      businessId: business.id,
      name: { equals: name, mode: "insensitive" },
    },
    select: { id: true },
  });
  if (duplicate) return { error: "A customer with this name already exists." };

  await prisma.customer.create({
    data: {
      businessId: business.id,
      name,
      phone: customerInput.phone || null,
      email: customerInput.email || null,
    },
  });

  revalidatePath("/customers");
  return { error: null };
}
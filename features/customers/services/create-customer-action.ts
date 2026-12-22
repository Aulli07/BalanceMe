"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { validateCustomerInput } from "../selectors/add-customer";
import type { AddCustomerInput } from "../types/customer-detail";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function createCustomerAction(input: AddCustomerInput) {
  const validationError = validateCustomerInput(input);
  if (validationError) return { error: validationError };

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in to add a customer." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  if (!business) return { error: "Set up a business before adding customers." };

  const name = input.name.trim();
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
      phone: input.phone.trim() || null,
      email: input.email.trim() || null,
    },
  });

  revalidatePath("/customers");
  return { error: null };
}
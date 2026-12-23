"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { BusinessDetails } from "../types/business-details";

export async function saveBusinessDetails(details: BusinessDetails) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
  });
  if (!business) return { error: "Business not found." };

  await prisma.$transaction([
    prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: details.fullName.trim(),
        email: details.email.trim(),
        phoneNo: details.userPhone.trim(),
      },
    }),
    prisma.business.update({
      where: { id: business.id },
      data: {
        name: details.businessName.trim(),
        category: details.category.trim(),
        phone: details.businessPhone.trim() || null,
        address: details.address.trim() || null,
      },
    }),
  ]);

  revalidatePath("/profile");
  revalidatePath("/profile/business-details");
  return { error: null };
}

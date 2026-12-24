"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  businessDetailsSchema,
  type BusinessDetails,
} from "../types/business-details";



export async function saveBusinessDetails(details: BusinessDetails) {
  const parsedDetails = businessDetailsSchema.safeParse(details);
  if (!parsedDetails.success) {
    return {
      error:
        parsedDetails.error.issues[0]?.message ??
        "Enter valid profile details.",
    };
  }
  const validDetails = parsedDetails.data;

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in." };

  const business = await prisma.business.findFirst({
    where: { ownerId: session.user.id },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
  });
  if (!business) return { error: "Business not found." };

  // Why are we placing it in a prism atransaction curly brace
  await prisma.$transaction([
    prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: validDetails.fullName,
        email: validDetails.email,
        phoneNo: validDetails.userPhone,
      },
    }),
    prisma.business.update({
      where: { id: business.id },
      data: {
        name: validDetails.businessName,
        category: validDetails.category,
        phone: validDetails.businessPhone || null,
        address: validDetails.address || null,
      },
    }),
  ]);

  revalidatePath("/profile");
  revalidatePath("/profile/business-details");
  return { error: null };
}

"use server";

import { headers } from "next/headers";
import { isAPIError } from "better-auth/api";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import {
  isPhoneNumber,
  normalizePhoneNumber,
  signInSchema,
} from "../types/auth-fields";




export async function submitPhoneSignIn(
  identifier: string,
  password: string,
) {
  const parsed = signInSchema.safeParse({ identifier, password });

  if (!parsed.success || !isPhoneNumber(parsed.data.identifier)) {
    return { error: { message: "Invalid credentials" } };
  }

  const phoneNo = normalizePhoneNumber(parsed.data.identifier);
  const user = await prisma.user.findUnique({
    where: { phoneNo },
    select: { email: true },
  });

  if (!user) {
    return { error: { message: "Invalid credentials" } };
  }

  try {
    await auth.api.signInEmail({
      body: { email: user.email, password },
      headers: await headers(),
    });

    return { error: null };
  } catch (error) {
    if (isAPIError(error)) {
      return { error: { message: "Invalid credentials" } };
    }

    throw error;
  }
}

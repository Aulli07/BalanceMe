import { auth } from "@/lib/auth";
import { businessDetailsSchema } from "@/features/business-setup/types/business-fields";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const userId = session.user.id;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = businessDetailsSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid business details.", issues: result.error.issues },
      { status: 400 },
    );
  }

  const { name, category, phone, address } = result.data;
  const existingBusiness = await getActiveBusinessFromDatabase(userId);

  const business = await prisma.business.create({
    data: {
      name,
      category,
      phone,
      address,
      ownerId: userId,
      isPrimary: existingBusiness === null,
    },
  });
  
  return NextResponse.json({ message: "Business created successfully.", business });
}




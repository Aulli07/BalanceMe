import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return NextResponse.json({ error: "Not signed in"}, { status: 401 });
  }

  const userId = session.user.id;

  return NextResponse.json({ userId });
}
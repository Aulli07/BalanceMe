import { createOverdueNotifications } from "@/features/notifications/services/create-overdue-notifications";

// Vercel calls this protected route once per day to find newly overdue sale debts.
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const created = await createOverdueNotifications();
  return Response.json({ created });
}

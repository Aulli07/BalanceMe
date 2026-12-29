import type { BusinessDetailsFields } from "../types/business-fields";

export async function createBusiness(
  data: BusinessDetailsFields,
): Promise<{ error: string | null }> {
  const response = await fetch("/api/businesses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result: { error?: string } = await response.json();

  if (!response.ok) {
    return { error: result.error ?? "Unable to submit business details." };
  }

  return { error: null };
}


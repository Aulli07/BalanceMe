import { AddCustomerInput } from "../types/customer-detail";

export function validateCustomerInput(input: AddCustomerInput): string | null {
  const trimmedName = input.name.trim();

  if (!trimmedName) return "Customer name is required.";
  if (trimmedName.length < 2) return "Name must be at least 2 characters.";

  if (input.phone.trim() && !/^\+?[\d\s-]{7,15}$/.test(input.phone.trim())) {
    return "Enter a valid phone number.";
  }

  if (
    input.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())
  ) {
    return "Enter a valid email address.";
  }

  return null;
}

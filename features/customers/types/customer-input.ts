import { z } from "zod";

const isValidPhoneNumber = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return (
    /^\+?[\d\s-]+$/.test(value) &&
    digits.length >= 7 &&
    digits.length <= 15
  );
};

export const customerInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Customer name is required.")
    .min(2, "Name must be at least 2 characters."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => !value || isValidPhoneNumber(value),
      "Enter a valid phone number.",
    ),
  email: z
    .string()
    .trim()
    .refine(
      (value) => !value || z.email().safeParse(value).success,
      "Enter a valid email address.",
    ),
});

export type AddCustomerInput = z.infer<typeof customerInputSchema>;

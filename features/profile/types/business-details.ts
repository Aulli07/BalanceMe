import { z } from "zod";

const isValidPhoneNumber = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return (
    /^\+?[\d\s()-]+$/.test(value) &&
    digits.length >= 7 &&
    digits.length <= 15
  );
};

export const businessDetailsSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name."),
  email: z
    .string()
    .trim()
    .pipe(z.email("Enter a valid email address.")),
  userPhone: z
    .string()
    .trim()
    .min(1, "Enter your phone number.")
    .refine(
      isValidPhoneNumber,
      "Enter a valid phone number.",
    ),
  businessName: z.string().trim().min(1, "Enter your business name."),
  category: z.string().trim().min(1, "Enter your business category."),
  businessPhone: z
    .string()
    .trim()
    .refine(
      (value) => !value || isValidPhoneNumber(value),
      "Enter a valid business phone number.",
    ),
  address: z.string().trim(),
});

export type BusinessDetails = z.infer<typeof businessDetailsSchema>;
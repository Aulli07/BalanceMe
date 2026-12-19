import { z } from "zod";

export const normalizePhoneNumber = (value: string) => {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return compact.replace(/^\+?234(?=\d{10}$)/, "0");
};

export const isPhoneNumber = (value: string) =>
  /^\d{11}$/.test(normalizePhoneNumber(value));

export const signInSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Enter your email or phone number")
    .refine(
      (value) =>
        z.email().safeParse(value).success || isPhoneNumber(value),
      "Enter a valid email address or 11-digit phone number",
    )
    .transform((value) =>
      isPhoneNumber(value) ? normalizePhoneNumber(value) : value,
    ),
  password: z.string().min(1, "Enter your password"),
});

export const signUpSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  phoneNo: z
    .string()
    .trim()
    .min(1, "Enter your phone number")
    .refine(
      (value) => /^\d{11}$/.test(normalizePhoneNumber(value)),
      "Enter a valid 11-digit Nigerian phone number",
    )
    .transform(normalizePhoneNumber),
});

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;
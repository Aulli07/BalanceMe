import { z } from "zod";

const usernamePattern = /^[a-zA-Z0-9_.]{3,30}$/;

const normalizePhoneNumber = (value: string) => {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return compact.replace(/^\+?234(?=\d{10}$)/, "0");
};

export const signInSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Enter your email or username")
    .refine(
      (value) =>
        z.email().safeParse(value).success || usernamePattern.test(value),
      "Enter a valid email address or username",
    ),
  password: z.string().min(1, "Enter your password"),
});

export const signUpSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  businessName: z.string().trim().min(1, "Enter your business name"),
  username: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || usernamePattern.test(value),
      "Use 3–30 letters, numbers, underscores, or periods",
    )
    .optional(),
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
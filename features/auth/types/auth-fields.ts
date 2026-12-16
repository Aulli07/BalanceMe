import { z } from "zod";

const usernameSchema = z.string().min(3);
const phoneSchema = z.string().regex(/^\d{11}$/);

const normalizePhoneNumber = (value: string) => {
  const compact = value.trim().replace(/[\s()-]/g, "");
  return compact.replace(/^\+?234(?=\d{10}$)/, "0");
};

export const signInSchema = z.object({
  identifier: z
    .string()
    .min(1, "Enter your username or phone number")
    .refine((val) => {
      return (
        usernameSchema.safeParse(val).success ||
        phoneSchema.safeParse(val).success
      );
    }, "Enter a correct username or phone number"),
  password: z.string().min(1, "Enter your password")
});

export const signUpSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  businessName: z.string().trim().min(1, "Enter your business name"),
  phoneNo: z
    .string()
    .refine((value) => {
      if (value.trim() === "") return true;
      return /^\d{11}$/.test(normalizePhoneNumber(value));
    }, "Enter a valid 11-digit Nigerian phone number")
    .optional()
    .or(z.literal(""))
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;
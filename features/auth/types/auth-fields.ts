import { z } from "zod";

export const signInSchema = z.object({
  phoneNumber: z.string().min(1, "Enter your phone number"),
  password: z.string().min(1, "Enter your password")
});

export const signUpSchema = z.object({
  email: z.email("Email must have an @ symbol"),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  businessName: z.string().min(1),
  phoneNo: z
    .string()
    .regex(/^\d{11}/, "Phone number must be exactly 11 digits")
    .optional()
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;
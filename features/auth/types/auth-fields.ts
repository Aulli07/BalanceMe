import { z } from "zod";

const usernameSchema = z.string().min(3);
const phoneSchema = z.string().regex(/^\d{11}$/);


export const signInSchema = z.object({
  identifier: z
    .string()
    .min(1, "Enter your username or phone number")
    .refine((val) => {
      usernameSchema.safeParse(val) ||
      phoneSchema.safeParse(val),
    "Enter a correct username or phone number"
    }),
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
    .regex(/^\d{11}$/, "Phone number must be exactly 11 digits")
    .optional()
})

export type SignInFields = z.infer<typeof signInSchema>;
export type SignUpFields = z.infer<typeof signUpSchema>;
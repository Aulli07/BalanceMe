import { z } from "zod";

export const businessDetailsSchema = z.object({
  name: z.string().trim().min(1, "Enter your business name"),
  category: z.string().trim().min(1, "Enter your business category"),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => !value || /^\+?[\d\s()-]{7,20}$/.test(value),
      "Enter a valid business phone number",
    ),
  address: z.string().trim().optional(),
});

export type BusinessDetailsFields = z.infer<typeof businessDetailsSchema>;

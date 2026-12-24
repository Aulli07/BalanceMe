import { z } from "zod";

const customerId = z.string().min(1, "Select a customer.");
const description = z
  .string()
  .trim()
  .min(1, "Add a description for this sale.")
  .refine(
    (value) => !/^\d+$/.test(value),
    "Description cannot contain only numbers.",
  );
const productPrice = z
  .number()
  .finite("Enter a valid product price greater than zero.")
  .positive("Enter a valid product price greater than zero.");
const amountPaid = z
  .number()
  .finite("Amount paid must be zero or more.")
  .min(0, "Amount paid must be zero or more.")
  .default(0);
const amountRepaid = z
  .number()
  .finite("Enter a repayment amount greater than zero.")
  .positive("Enter a repayment amount greater than zero.");
const selectedSaleIds = z
  .array(z.string().min(1))
  .min(1, "Select at least one outstanding purchase to repay.");

const saleEntrySchema = z
  .object({
    customerId,
    mode: z.literal("sale"),
    description,
    productPrice,
    amountPaid,
  })
  .superRefine((entry, context) => {
    if (entry.amountPaid >= entry.productPrice) {
      context.addIssue({
        code: "custom",
        path: ["amountPaid"],
        message: "Amount paid must be less than the product price.",
      });
    }
  });

const repaymentEntrySchema = z.object({
  customerId,
  mode: z.literal("repayment"),
  amountRepaid,
  selectedSaleIds,
});

const saleRepaymentEntrySchema = z
  .object({
    customerId,
    mode: z.literal("sale_repayment"),
    description,
    productPrice,
    amountPaid,
    amountRepaid,
    selectedSaleIds,
  })
  .superRefine((entry, context) => {
    if (entry.amountPaid >= entry.productPrice) {
      context.addIssue({
        code: "custom",
        path: ["amountPaid"],
        message: "Amount paid must be less than the product price.",
      });
    }
  });

export const createEntrySchema = z.discriminatedUnion("mode", [
  saleEntrySchema,
  repaymentEntrySchema,
  saleRepaymentEntrySchema,
]);

export type SaleEntryInput = z.infer<typeof saleEntrySchema>;
export type RepaymentEntryInput = z.infer<typeof repaymentEntrySchema>;
export type SaleRepaymentEntryInput = z.infer<
  typeof saleRepaymentEntrySchema
>;

import { getOwedDetailsOfTransaction } from "@/shared/selectors/txn-owe-getters";
import type { SaleTransaction } from "@/shared/types/domain";
import { z } from "zod";

function isReceiptFile(value: unknown): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "type" in value &&
    typeof value.type === "string" &&
    "size" in value &&
    typeof value.size === "number"
  );
}

export const entryFieldsSchema = z
  .object({
    validationStep: z.union([z.literal(1), z.literal(2)]),
    entryType: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    customerId: z.string(),
    productPrice: z.string(),
    amountPaid: z.string(),
    amountRepaid: z.string(),
    selectedPurchases: z.array(
      z.custom<SaleTransaction>(
        (value) => typeof value === "object" && value !== null,
      ),
    ),
    description: z.string(),
    receipt: z.custom<File>().optional(),
  })
  .superRefine((fields, context) => {
    if (fields.validationStep === 1) {
      if (!fields.customerId) {
        context.addIssue({
          code: "custom",
          path: ["customerId"],
          message: "Select a customer before continuing.",
        });
      }

      if (fields.entryType !== 1) {
        const productPrice = Number(fields.productPrice);
        const amountPaid = Number(fields.amountPaid);

        if (!Number.isFinite(productPrice) || productPrice <= 0) {
          context.addIssue({
            code: "custom",
            path: ["productPrice"],
            message: "Enter a valid product price greater than zero.",
          });
        } else if (!Number.isFinite(amountPaid) || amountPaid < 0) {
          context.addIssue({
            code: "custom",
            path: ["amountPaid"],
            message: "Amount paid must be zero or more.",
          });
        } else if (amountPaid >= productPrice) {
          context.addIssue({
            code: "custom",
            path: ["amountPaid"],
            message: "Amount paid must be less than the product price.",
          });
        }
      }

      if (fields.entryType !== 0) {
        const selectedPurchases = fields.selectedPurchases.filter(
          (purchase) => purchase.customerId === fields.customerId,
        );
        const totalOwed = selectedPurchases.reduce(
          (total, purchase) =>
            total +
            getOwedDetailsOfTransaction(purchase).outstandingAmount,
          0,
        );
        const amountRepaid = Number(fields.amountRepaid);

        if (selectedPurchases.length === 0) {
          context.addIssue({
            code: "custom",
            path: ["selectedPurchases"],
            message: "Select at least one outstanding purchase to repay.",
          });
        } else if (!Number.isFinite(amountRepaid) || amountRepaid <= 0) {
          context.addIssue({
            code: "custom",
            path: ["amountRepaid"],
            message: "Enter a repayment amount greater than zero.",
          });
        } else if (totalOwed <= 0) {
          context.addIssue({
            code: "custom",
            path: ["selectedPurchases"],
            message: "The selected purchases have no outstanding balance.",
          });
        } else if (amountRepaid > totalOwed) {
          const excess = amountRepaid - totalOwed;
          context.addIssue({
            code: "custom",
            path: ["amountRepaid"],
            message: `Repayment exceeds the selected purchases' balance by ₦${excess.toLocaleString("en-NG")}.`,
          });
        }
      }

      return;
    }

    if (fields.entryType !== 1) {
      const description = fields.description.trim();
      if (!description) {
        context.addIssue({
          code: "custom",
          path: ["description"],
          message: "Add a description for this sale.",
        });
      } else if (/^\d+$/.test(description)) {
        context.addIssue({
          code: "custom",
          path: ["description"],
          message: "Description cannot contain only numbers.",
        });
      }
    }

    if (
      fields.receipt !== undefined &&
      (!isReceiptFile(fields.receipt) ||
        fields.receipt.size === 0 ||
        (!fields.receipt.type.startsWith("image/") &&
          fields.receipt.type !== "application/pdf"))
    ) {
      context.addIssue({
        code: "custom",
        path: ["receipt"],
        message: "Choose a valid image or PDF receipt.",
      });
    }
  });

export type EntryFields = z.infer<typeof entryFieldsSchema>;

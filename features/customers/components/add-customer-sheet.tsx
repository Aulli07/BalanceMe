"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { LuX, LuUser, LuPhone, LuMail } from "react-icons/lu";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import { createCustomerAction } from "../services/create-customer-action";
import { updateCustomerAction } from "../services/customer-actions";
import type { AddCustomerSheetProps } from "../types/customer-detail";
import {
  customerInputSchema,
  type AddCustomerInput,
} from "../types/customer-input";
import { FormField } from "../ui/form-field";
import { getInitialsOfName } from "@/shared/utils/get-initials";

export function AddCustomerSheet({
  open,
  setOpen,
  onCustomerAdded,
  customer,
}: AddCustomerSheetProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<AddCustomerInput>({
    resolver: zodResolver(customerInputSchema),
    defaultValues: {
      name: customer?.name ?? "",
      phone: customer?.phone ?? "",
      email: customer?.email ?? "",
    },
  });
  const customerName = useWatch({ control, name: "name" });

  if (typeof document === "undefined") return null;

  function resetForm() {
    reset();
    clearErrors();
  }

  function handleClose() {
    resetForm();
    setOpen(false);
  }

  const onSubmit: SubmitHandler<AddCustomerInput> = async (data) => {
    try {
      const result = customer
        ? await updateCustomerAction(customer.id, data)
        : await createCustomerAction(data);
      if (result.error) {
        setError("root", { message: result.error });
        return;
      }

      resetForm();
      setOpen(false);
      onCustomerAdded();
    } catch {
      setError("root", {
        message: "Could not save customer. Please try again.",
      });
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end bg-[var(--scrim)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
        >
          <motion.div
            className="w-full rounded-t-[2rem] bg-[var(--surface)] px-5 pb-7 pt-3 text-[var(--ink)]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="mx-auto mb-7 h-1.5 w-16 rounded-full bg-[var(--line)]" />

            {/* Title row */}
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight">
                {customer ? "Edit customer" : "Add a customer"}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={handleClose}
                className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--subtle-surface)] text-[var(--forest)] transition-colors hover:bg-[var(--line)]"
              >
                <LuX className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              onChange={() => clearErrors("root")}
              className="mt-5 grid gap-4"
            >
              {/* Name */}
              <FormField
                icon={<LuUser className="size-[18px]" />}
                label="Customer name"
                placeholder="e.g. Mariam Bello"
                name="name"
                register={register}
                errors={errors}
                required
              />

              {/* Phone */}
              <FormField
                icon={<LuPhone className="size-[18px]" />}
                label="Phone number"
                placeholder="+234 801 234 5678"
                name="phone"
                register={register}
                errors={errors}
                type="tel"
              />

              {/* Email */}
              <FormField
                icon={<LuMail className="size-[18px]" />}
                label="Email address"
                placeholder="customer@example.com"
                name="email"
                register={register}
                errors={errors}
                type="email"
              />

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--subtle-surface)] px-4 py-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-sm font-extrabold text-[var(--forest)]">
                  {customerName.trim() ? (
                    getInitialsOfName(customerName)
                  ) : (
                    <LuUser className="size-[18px]" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    Customer avatar
                  </p>
                  <p className="text-[11px] text-[var(--muted)]">
                    Initials will appear when no photo is available
                  </p>
                </div>
              </div>
              {errors.root?.message && (
                <p role="alert" className="text-sm font-medium text-[var(--cancel-red)]">
                  {errors.root.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full rounded-full bg-[var(--forest)] py-3.5 text-base font-bold text-[var(--forest-contrast)] transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-50"
              >
                {isSubmitting
                  ? customer
                    ? "Saving…"
                    : "Adding…"
                  : customer
                    ? "Save changes"
                    : "Add customer"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

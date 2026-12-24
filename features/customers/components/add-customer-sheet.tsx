"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { LuX, LuUser, LuPhone, LuMail, LuImagePlus } from "react-icons/lu";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { createCustomerAction } from "../services/create-customer-action";
import type { AddCustomerSheetProps } from "../types/customer-detail";
import {
  customerInputSchema,
  type AddCustomerInput,
} from "../types/customer-input";
import { FormField } from "../ui/form-field";

export function AddCustomerSheet({
  open,
  setOpen,
  onCustomerAdded,
}: AddCustomerSheetProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<AddCustomerInput>({
    resolver: zodResolver(customerInputSchema),
    defaultValues: { name: "", phone: "", email: "" },
  });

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
      const result = await createCustomerAction(data);
      if (result.error) {
        setError("root", { message: result.error });
        return;
      }

      resetForm();
      setOpen(false);
      onCustomerAdded();
    } catch {
      setError("root", {
        message: "Could not add customer. Please try again.",
      });
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end bg-black/40"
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
            <div className="mx-auto mb-7 h-1.5 w-16 rounded-full bg-[#dce4d5]" />

            {/* Title row */}
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight">
                Add a customer
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={handleClose}
                className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f0f3eb] text-[#56705d]"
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

              {/* Avatar placeholder */}
              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-[var(--line)] px-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f0f3eb] text-[#56705d]">
                  <LuImagePlus className="size-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    Customer photo
                  </p>
                  <p className="text-[11px] text-[var(--muted)]">
                    Optional · tap to upload
                  </p>
                </div>
              </div>
              {errors.root?.message && (
                <p role="alert" className="text-sm font-medium text-red-500">
                  {errors.root.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full rounded-full bg-[var(--forest)] py-3.5 text-base font-bold text-white transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-50"
              >
                {isSubmitting ? "Adding…" : "Add customer"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

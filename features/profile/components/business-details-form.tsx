"use client";

import Link from "next/link";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useForm,
  type SubmitHandler,
  type UseFormRegister,
} from "react-hook-form";
import { LuArrowLeft, LuBuilding2, LuSave, LuUserRound } from "react-icons/lu";

import { saveBusinessDetails } from "../services/update-details";
import {
  businessDetailsSchema,
  type BusinessDetails,
} from "../types/business-details";

export function BusinessDetailsForm({
  initialDetails,
}: {
  initialDetails: BusinessDetails;
}) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<BusinessDetails>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: initialDetails,
  });

  const onSubmit: SubmitHandler<BusinessDetails> = async (data) => {
    clearErrors("root");
    setSaved(false);

    try {
      const result = await saveBusinessDetails(data);
      if (result.error) {
        setError("root", { message: result.error });
        return;
      }

      reset(data);
      setSaved(true);
    } catch {
      setError("root", {
        message: "Could not save profile details. Please try again.",
      });
    }
  };

  return (
    <main className="min-h-screen bg-[var(--paper)] px-5 pb-32 text-[var(--ink)]">
      <header className="mx-auto flex max-w-xl items-center gap-3 py-3">
        <Link
          href="/profile"
          aria-label="Back to profile"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--forest)]"
        >
          <LuArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-extrabold">Profile Information</h1>
      </header>

      <div className="mx-auto max-w-xl">
        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => {
            clearErrors("root");
            setSaved(false);
          }}
        >
          <section className="border-t border-[var(--forest)]/30 py-6">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid size-8.5 place-items-center rounded-lg bg-[var(--lime)] text-[var(--forest)]">
                <LuUserRound className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-md font-extrabold">Your details</h2>
            </div>
            <div className="space-y-4">
              <DetailField
                id="full-name"
                name="fullName"
                label="Full name"
                register={register}
                error={errors.fullName?.message}
              />
              <DetailField
                id="email"
                name="email"
                label="Email address"
                type="email"
                register={register}
                error={errors.email?.message}
              />
              <DetailField
                id="user-phone"
                name="userPhone"
                label="Phone number"
                type="tel"
                register={register}
                error={errors.userPhone?.message}
              />
            </div>
          </section>

          <section className="border-t border-[var(--forest)]/20 py-6">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid size-8.5 place-items-center rounded-lg bg-[var(--lime)] text-[var(--forest)]">
                <LuBuilding2 className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-md font-extrabold">Your business</h2>
            </div>
            <div className="space-y-4">
              <DetailField
                id="business-name"
                name="businessName"
                label="Business name"
                register={register}
                error={errors.businessName?.message}
              />
              <DetailField
                id="business-category"
                name="category"
                label="Business category"
                register={register}
                error={errors.category?.message}
              />
              <DetailField
                id="business-phone"
                name="businessPhone"
                label="Business phone"
                type="tel"
                register={register}
                error={errors.businessPhone?.message}
              />
              <DetailField
                id="business-address"
                name="address"
                label="Business address"
                register={register}
                error={errors.address?.message}
              />
            </div>
          </section>

          <div className="border-t border-[var(--line)] pt-5">
            <button type="submit" disabled={!isDirty || isSubmitting} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-4 text-sm font-bold text-[var(--paper)] disabled:bg-[var(--line)] disabled:text-[var(--muted)]">
              <LuSave className="size-4" aria-hidden="true" />
              {isSubmitting ? "Saving..." : "Save changes"}
            </button>
            <p
              aria-live="polite"
              className={`mt-2 text-center text-sm ${errors.root ? "text-red-500" : "text-[var(--muted)]"}`}
            >
              {errors.root?.message ?? (saved ? "Saved." : "")}
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}

function DetailField({
  id,
  label,
  name,
  register,
  error,
  type = "text",
}: {
  id: string;
  label: string;
  name: keyof BusinessDetails;
  register: UseFormRegister<BusinessDetails>;
  error?: string;
  type?: "text" | "email" | "tel";
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#647362]">{label}</span>
      <input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...register(name)}
        className="min-h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--ink)] outline-none"
      />
      {error && (
        <span id={`${id}-error`} className="mt-1 block text-xs text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}

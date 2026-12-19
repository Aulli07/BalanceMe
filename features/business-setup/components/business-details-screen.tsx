"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { LuArrowRight, LuBuilding2 } from "react-icons/lu";
import { useRouter } from "next/navigation";

import { AuthField } from "@/features/auth/ui/auth-field";
import {
  businessDetailsSchema,
  type BusinessDetailsFields,
} from "../types/business-fields";



export function BusinessDetailsScreen() {
  const router = useRouter();
  const {
    handleSubmit,
    register,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<BusinessDetailsFields>({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: {
      name: "",
      category: "",
      phone: "",
      address: "",
    },
  });

  const onSubmit: SubmitHandler<BusinessDetailsFields> = async (data) => {
    try {
      const response = await fetch("/api/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setError("root", {
          message: result.error ?? "Unable to submit business details.",
        });
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("root", {
        message: "Unable to connect. Please try again.",
      });
    }
  };

  return (
    <main className="flex min-h-[calc(100svh-5rem)] flex-1 flex-col bg-[var(--paper)] px-5 py-10 text-[var(--ink)]">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
        <div className="mb-7 text-center">
          <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-[var(--lime)] text-[var(--forest)]">
            <LuBuilding2 aria-hidden="true" className="size-6" />
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Set up your business
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-[var(--muted)]">
            Add the details for your first business. You can manage more
            businesses later.
          </p>
        </div>

        <form
          aria-label="Business details"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_20px_40px_-30px_rgba(18,61,43,0.35)] sm:p-8"
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => clearErrors("root")}
        >
          <div className="space-y-5">
            <AuthField
              label="Business name"
              placeholder="Adeola Farm Supplies"
              register={register}
              name="name"
              errors={errors}
            />
            <AuthField
              label="Business category"
              placeholder="Agriculture"
              register={register}
              name="category"
              errors={errors}
            />
            <AuthField
              label="Business phone (optional)"
              placeholder="08012345678"
              type="tel"
              register={register}
              name="phone"
              errors={errors}
            />
            <AuthField
              label="Business address (optional)"
              placeholder="12 Market Road, Ibadan"
              register={register}
              name="address"
              errors={errors}
            />
          </div>

          <p className="mt-4 text-sm text-[var(--muted)]">
            Currency will default to NGN.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest-dark)] px-5 py-3 text-base font-bold text-white"
          >
            Finish for now
            <LuArrowRight
              aria-hidden="true"
              className="size-5 text-[var(--lime)]"
            />
          </button>

          <p
            aria-live="polite"
            className="mt-4 text-center text-sm text-[var(--muted)]"
          >
            {errors.root?.message ?? ""}
          </p>
        </form>
      </div>
    </main>
  );
}

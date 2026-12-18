"use client";

import { LuArrowRight } from "react-icons/lu";
import type { SignUpFields } from "../types/auth-fields";
import { signUpSchema } from "../types/auth-fields";
import { AuthField } from "../ui/auth-field";
import { AuthHeader } from "../ui/auth-header";
import { AuthErrorDialog } from "../ui/auth-error-dialog";
import { submitSignUp } from "../services/auth-service";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function SignUpScreen() {
  const router = useRouter();
  const {
    handleSubmit,
    register,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFields>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit: SubmitHandler<SignUpFields> = async (data) => {
    try {
      const { error } = await submitSignUp(data);

      if (error) {
        setError("root", {
          message: error.message ?? "Unable to create your account",
        });
        return;
      }

      router.push("/");
    } catch {
      setError("root", {
        message: "Unable to connect. Please try again.",
      });
    }
  };

  return (
    <main className="flex min-h-[calc(100svh-5rem)] flex-1 flex-col bg-[var(--paper)]">
      <AuthHeader />
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-12">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            Create your account
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-[var(--muted)]">
            Start tracking sales and customer debts in seconds.
          </p>
        </div>

        <form
          aria-label="Create your account"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_20px_40px_-30px_rgba(18,61,43,0.35)] sm:p-8"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="space-y-5">
            <AuthField
              label="First Name"
              placeholder="Adeola"
              register={register}
              name="firstName"
              errors={errors}
            />

            <AuthField
              label="Last Name"
              placeholder="Martins"
              register={register}
              name="lastName"
              errors={errors}
            />

            <AuthField
              label="Business name"
              placeholder="Adeola Farm Supplies"
              register={register}
              name="businessName"
              errors={errors}
            />

            <AuthField
              label="Username (optional)"
              placeholder="Adeola_123"
              register={register}
              name="username"
              errors={errors}
            />

            <AuthField
              label="Email"
              placeholder="adeola@farmsupplies.ng"
              type="email"
              register={register}
              name="email"
              errors={errors}
            />

            <AuthField
              label="Phone Number"
              placeholder="08012345678"
              type="tel"
              register={register}
              name="phoneNo"
              errors={errors}
            />

            <AuthField
              label="Create password"
              placeholder="Create a password"
              type="password"
              password
              register={register}
              name="password"
              errors={errors}
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest-dark)] px-5 py-3 text-base font-bold text-[var(--ink)]"
          >
            {isSubmitting ? "Creating account..." : "Create account"}
            <LuArrowRight
              aria-hidden="true"
              className="size-5 text-[var(--lime)]"
            />
          </button>
        </form>

        <AuthErrorDialog
          message={errors.root?.message}
          onClose={() => clearErrors("root")}
        />

        <p className="mt-8 text-center text-sm text-[var(--muted)]">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-[var(--forest)] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

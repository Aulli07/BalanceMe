"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuArrowRight } from "react-icons/lu";

import type { SignInFields } from "@/features/auth/types/auth-fields";
import { signInSchema } from "@/features/auth/types/auth-fields";
import { AuthHeader } from "../ui/auth-header";
import { AuthField } from "../ui/auth-field";
import { AuthErrorDialog } from "../ui/auth-error-dialog";
import { submitSignIn } from "../services/auth-service";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function SignInScreen() {
  const router = useRouter();
  const {
    handleSubmit,
    register,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<SignInFields>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit: SubmitHandler<SignInFields> = async (data) => {
    try {
      const { error } = await submitSignIn(data);

      if (error) {
        setError("root", {
          message: error.message ?? "Invalid credentials",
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
    <main className="flex min-h-[calc(100svh-5rem)] flex-1 flex-col bg-[var(--paper)]">
      <AuthHeader />
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
            Welcome back
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-[var(--muted)]">
            Sign in to check your daily sales and customer balances.
          </p>
        </div>

        <form
          aria-label="Sign in"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_20px_40px_-30px_rgba(18,61,43,0.35)] sm:p-8"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="space-y-6">
            <AuthField
              label="Email or Phone number"
              placeholder="adeola@example.com or 08012345678"
              name="identifier"
              register={register}
              errors={errors}
            />
            <AuthField
              label="Password"
              placeholder="Enter your password"
              type="password"
              name="password"
              register={register}
              errors={errors}
              password
            />
          </div>
          <div className="mt-4 text-right">
            <button
              type="button"
              className="text-sm font-semibold text-[var(--forest)]"
            >
              Forgot password?
            </button>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest-dark)]  px-5 py-3 text-base font-bold text-white"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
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
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-bold text-[var(--forest)] hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}

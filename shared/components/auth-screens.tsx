import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuEye } from "react-icons/lu";

function AuthHeader() {
  return (
    <header className="relative flex h-16 items-center justify-center border-b border-[var(--line)] px-5">
      <Link
        href="/"
        aria-label="Back to BalanceMe home"
        className="absolute left-5 grid size-9 place-items-center rounded-lg text-[var(--ink)] transition-colors hover:bg-[var(--subtle-surface)]"
      >
        <LuArrowLeft aria-hidden="true" className="size-5" />
      </Link>
      <Link href="/" className="flex items-center gap-2 text-[var(--ink)]">
        <span className="grid size-9 place-items-center rounded-xl bg-[var(--forest)] text-lg font-black text-[var(--lime)]">
          b.
        </span>
        <span className="text-lg font-extrabold tracking-tight">BalanceMe</span>
      </Link>
    </header>
  );
}

function AuthField({
  label,
  placeholder,
  type = "text",
  password = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  password?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold text-[var(--ink)]">
      {label}
      <span className="relative mt-2 block">
        <input
          type={type}
          placeholder={placeholder}
          className="h-12 w-full rounded-xl border border-[#d9ddd3] bg-white/90 px-4 pr-11 text-base font-normal text-[#202820] shadow-sm outline-none transition focus:border-[var(--forest-soft)] focus:ring-2 focus:ring-[var(--forest-soft)]/15 placeholder:text-[#858b85]"
        />
        {password && (
          <LuEye
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-[#828982]"
          />
        )}
      </span>
    </label>
  );
}

export function SignInScreen() {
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

        <section
          aria-label="Sign in"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_20px_40px_-30px_rgba(18,61,43,0.35)] sm:p-8"
        >
          <div className="space-y-6">
            <AuthField
              label="Email or phone number"
              placeholder="adeola@farmsupplies.ng"
            />
            <AuthField
              label="Password"
              placeholder="Enter your password"
              type="password"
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
            type="button"
            className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest-dark)]  px-5 py-3 text-base font-bold text-white"
          >
            Sign in
            <LuArrowRight aria-hidden="true" className="size-5 text-[var(--lime)]" />
          </button>
        </section>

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

export function SignUpScreen() {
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

        <section
          aria-label="Create your account"
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_20px_40px_-30px_rgba(18,61,43,0.35)] sm:p-8"
        >
          <div className="space-y-5">
            <AuthField label="Full name" placeholder="Adeola Martins" />
            <AuthField label="Business name" placeholder="Adeola Farm Supplies" />
            <AuthField
              label="Email or phone number"
              placeholder="adeola@farmsupplies.ng"
            />
            <AuthField
              label="Create password"
              placeholder="Create a password"
              type="password"
              password
            />
          </div>
          <button
            type="button"
            className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest-dark)] px-5 py-3 text-base font-bold text-[var(--ink)]"
          >
            Create account
            <LuArrowRight aria-hidden="true" className="size-5 text-[var(--lime)]" />
          </button>
        </section>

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

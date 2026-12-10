import Link from "next/link";
import {
  LuArrowRight,
  LuCheck,
} from "react-icons/lu";



function Brand() {
  return (
    <Link
      href="/"
      aria-label="BalanceMe home"
      className="flex items-center gap-2 text-[var(--ink)]"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-[var(--forest)] text-lg font-black text-[var(--lime)]">
        b.
      </span>
      <span className="text-lg font-extrabold tracking-tight">BalanceMe</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="flex-1 bg-[var(--paper)] text-[var(--ink)]">
      <header>
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8"
        >
          <Brand />
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--forest)] transition-colors bg-[var(--subtle-surface)]"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="hidden rounded-lg border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--subtle-surface)] sm:inline-flex"
            >
              Create account
            </Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14 lg:pb-16 lg:pt-16">
        <section className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold uppercase leading-[1.08] tracking-[-0.045em] text-[var(--ink)] sm:text-5xl lg:mx-0 lg:text-[3.55rem]">
              Know who owes you.
              <span className="block text-[var(--forest)]">
                Grow your business.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg lg:mx-0">
              Track daily sales, manage customer debts, and ask BallyAI anything
              about your business.
            </p>
            <div className="mt-27 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/sign-up"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--forest)]/90 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--forest-dark)]"
              >
                Create account
                <LuArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border-3 border-[var(--line)] px-5 py-3 text-sm font-bold text-[var(--forest)] transition-colors hover:bg-[var(--subtle-surface)]"
              >
                Sign in
              </Link>
            </div>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--muted)] lg:justify-start">
              {["100% Secure", "Automated debt reminders"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-1">
                    <LuCheck
                      aria-hidden="true"
                      className="size-3.5 text-[var(--forest-soft)]"
                    />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

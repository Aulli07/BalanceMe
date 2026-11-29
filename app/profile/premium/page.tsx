"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowLeft, LuCircleCheck } from "react-icons/lu";

export default function PremiumPage() {
  const [paymentNotice, setPaymentNotice] = useState(false);

  return (
    <main className="h-[100dvh] overflow-hidden bg-[linear-gradient(to_bottom,var(--paper)_0,var(--paper)_56px,var(--forest)_72px,var(--forest)_100%)]">
      <header className="h-16 bg-transparent px-5">
        <div className="mx-auto flex h-full max-w-xl items-center gap-3">
          <Link
            href="/profile"
            aria-label="Back to profile"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--forest)] text-[var(--lime)] transition-transform active:scale-95"
          >
            <LuArrowLeft className="size-5" aria-hidden="true" />
          </Link>
          <span className="text-lg font-extrabold text-[var(--forest)]">
            Go Premium
          </span>
        </div>
      </header>

      <div className="mx-auto flex h-[calc(100dvh-4rem)] max-w-xl flex-col px-5">
        <section className="pt-5 pb-4" aria-labelledby="premium-heading">
          <h1
            id="premium-heading"
            className="max-w-md text-[2.25rem] font-extrabold leading-[1.05] text-white"
          >
            Know where every naira is.
          </h1>
        </section>

        <section className="pb-4" aria-labelledby="premium-benefits-heading">
          <h2 id="premium-benefits-heading" className="sr-only">
            Premium benefits
          </h2>
          <ul className="space-y-4">
            <Benefit text="Unlimited customers" />
            <Benefit text="Track payments and debts, with reminders" />
            <Benefit text="Weekly sales and profit insights" />
            <Benefit text="Export reports as PDF" />
          </ul>
        </section>

        <section
          className="mt-auto mb-5 rounded-2xl bg-[var(--lime)] px-5 py-4 text-[var(--forest)]"
          aria-label="Premium membership"
        >
          <div className="border-b border-[var(--forest)]/10 pb-3">
            <div className="flex items-baseline gap-1.5">
              <p className="text-3xl font-extrabold tracking-tight">₦2,500</p>
              <p className="text-base font-medium">/ month</p>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-[var(--forest-soft)]">
              Cancel anytime
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaymentNotice(true)}
            className="mt-3 flex h-14 w-full items-center justify-center rounded-xl bg-[var(--forest)] px-5 text-base font-extrabold text-[var(--lime)] transition-transform active:scale-[.98]"
          >
            Upgrade to Premium
          </button>
          <p
            aria-live="polite"
            className="min-h-5 pt-2 text-center text-xs font-bold"
          >
            {paymentNotice
              ? "Premium payments are not available just yet."
              : ""}
          </p>
        </section>
      </div>
    </main>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-base leading-5 text-white">
      <LuCircleCheck
        className="mt-0.5 size-6 shrink-0 text-[var(--lime)]"
        aria-hidden="true"
      />
      <span>{text}</span>
    </li>
  );
}

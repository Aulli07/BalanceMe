"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowLeft, LuCircleCheck } from "react-icons/lu";

export default function PremiumPage() {
  const [paymentNotice, setPaymentNotice] = useState(false);

  return (
    <main className="h-[100dvh] overflow-hidden bg-[var(--forest)]">
      <header className="px-5 bg-[var(--lime)] py-3">
        <div className="mx-auto flex h-full max-w-xl items-center gap-3">
          <Link
            href="/profile"
            aria-label="Back to profile"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--forest)] transition-transform active:scale-95 hover:bg-[var(--forest-dark)]"
          >
            <LuArrowLeft className="size-5 text-[var(--paper)]" aria-hidden="true" />
          </Link>
          <span className="text-lg font-extrabold text-[var(--forest)]">
            Go Premium
          </span>
        </div>
      </header>
    
      <div className="mx-auto flex h-[calc(100dvh-4rem)] max-w-xl flex-col px-5 bg-[var(--forest)] mt-9">
        <section className="pb-4" aria-labelledby="premium-heading">
          <h1
            id="premium-heading"
            className="max-w-md text-[2.25rem] font-extrabold leading-[1.05] text-[var(--paper)]"
          >
            Know where every naira is.
          </h1>
        </section>

        <section className="pb-4 mt-5" aria-labelledby="premium-benefits-heading">
          <ul className="space-y-4.5">
            <Benefit text="Unlimited customers" />
            <Benefit text="Track payments and debts, with reminders" />
            <Benefit text="Weekly sales and profit insights" />
            <Benefit text="Export reports as PDF" />
            <Benefit text="Chat with AI on any customer or transaction" />
          </ul>
        </section>

{/* rounded-2xl bg-[var(--lime)] */}
        <section
          className="mt-auto mb-5 space-y-2 px-5 py-4"
          aria-label="Premium membership"
        >
          <p className="text-sm font-semibold text-[var(--paper)]/80">Pay</p>
          <div className="border-b border-[var(--forest)]/10 pb-3">
            <div className="flex items-baseline gap-1.5">
              <p className="text-4xl font-extrabold tracking-tight text-[var(--paper)]">₦2,500</p>
              <p className="text-lg font-medium text-[var(--paper)]">/ month</p>
            </div>
            {/* <p className="mt-0.5 text-sm font-semibold text-[var(--paper)]">
              Cancel anytime
            </p> */}
          </div>

          <button
            type="button"
            onClick={() => setPaymentNotice(true)}
            className="mt-3 flex h-14 w-full items-center justify-center rounded-xl bg-[var(--lime)] px-5 text-base font-extrabold text-[var(--forest)] transition-transform active:scale-[.98]"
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
    <li className="flex items-start gap-3 text-base leading-5 text-[var(--paper)]">
      <LuCircleCheck
        className="mt-0.5 size-6 shrink-0 text-[var(--lime)]"
        aria-hidden="true"
      />
      <span>{text}</span>
    </li>
  );
}

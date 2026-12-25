"use client";

import { useState } from "react";
import { LuCircleCheck } from "react-icons/lu";

import { ProfileSubpageShell } from "@/features/profile/components/profile-subpage-shell";

export default function PremiumPage() {
  const [paymentNotice, setPaymentNotice] = useState(false);

  return (
    <ProfileSubpageShell title="Go Premium">
      <section
        className="rounded-3xl bg-[var(--forest)] p-5 text-[var(--forest-contrast)]"
        aria-labelledby="premium-heading"
      >
        <h2
          id="premium-heading"
          className="max-w-md text-[2.25rem] font-extrabold leading-[1.05]"
        >
          Know where every naira is.
        </h2>
      </section>

      <section
        className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"
        aria-label="Premium benefits"
      >
        <ul className="space-y-4">
          <Benefit text="Unlimited customers" />
          <Benefit text="Track payments and debts, with reminders" />
          <Benefit text="Weekly sales and profit insights" />
          <Benefit text="Export reports as PDF" />
          <Benefit text="Chat with AI on any customer or transaction" />
        </ul>
      </section>

      <section
        className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
        aria-label="Premium membership"
      >
        <p className="text-sm font-semibold text-[var(--muted)]">Pay</p>
        <div className="border-b border-[var(--line)] pb-3">
          <div className="flex items-baseline gap-1.5">
            <p className="text-4xl font-extrabold tracking-tight text-[var(--ink)]">
              ₦2,500
            </p>
            <p className="text-lg font-medium text-[var(--muted)]">/ month</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaymentNotice(true)}
          className="flex h-14 w-full items-center justify-center rounded-2xl bg-[var(--forest)] px-5 text-base font-extrabold text-[var(--forest-contrast)] transition-opacity hover:opacity-90 active:scale-[.98]"
        >
          Upgrade to Premium
        </button>
        <p
          aria-live="polite"
          className="min-h-5 pt-1 text-center text-xs font-bold text-[var(--muted)]"
        >
          {paymentNotice
            ? "Premium payments are not available just yet."
            : ""}
        </p>
      </section>
    </ProfileSubpageShell>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 text-sm font-medium leading-5 text-[var(--ink)]">
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--subtle-surface)] text-[var(--forest)]">
        <LuCircleCheck className="size-4" aria-hidden="true" />
      </span>
      <span className="pt-1">{text}</span>
    </li>
  );
}

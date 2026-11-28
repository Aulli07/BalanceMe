"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowLeft, LuArrowUpRight, LuBadgeCheck } from "react-icons/lu";

export default function PremiumPage() {
  const [paymentNotice, setPaymentNotice] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--forest)] px-5 pb-32 text-[var(--surface)]">
      <header className="mx-auto flex min-h-16 max-w-xl items-center gap-3 pt-2">
        <Link
          href="/profile"
          aria-label="Back to profile"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
        >
          <LuArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <span className="text-md font-bold text-white">Go Premium</span>
        <LuBadgeCheck
          className="ml-auto size-5 text-[var(--lime)]"
          aria-hidden="true"
        />
      </header>

      <div className="relative mx-auto max-w-xl">
        <section className="pb-8 pt-9" aria-labelledby="premium-heading">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--lime)]">
            Your business, with room to grow
          </p>
          <h1
            id="premium-heading"
            className="max-w-md text-4xl font-extrabold leading-[1.08] text-white"
          >
            Make every naira count.
          </h1>
        </section>

        <section className="py-6" aria-labelledby="premium-benefits-heading">
          <h2
            id="premium-benefits-heading"
            className="mb-4 text-sm font-bold text-white"
          >
            A clearer way to grow
          </h2>
          <ul className="space-y-3">
            <Benefit text="Keep building your customer list" />
            <Benefit text="See what is coming in and what is still owed" />
            <Benefit text="Spot your business trends at a glance" />
          </ul>
        </section>

        <section
          className="rounded-2xl bg-[var(--lime)] p-4 text-[var(--forest)]"
          aria-label="Premium membership"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--forest)] text-[var(--lime)]">
              <LuBadgeCheck className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-extrabold">Go Premium</h2>
              <p className="mt-1 text-xs leading-5 text-[#35543b]">
                More clarity for every step of your business journey.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPaymentNotice(true)}
            className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-4 text-sm font-bold text-white transition-transform active:scale-[.98]"
          >
            Continue to payment
            <LuArrowUpRight className="size-4" aria-hidden="true" />
          </button>
          <p
            aria-live="polite"
            className="mt-2 min-h-4 text-center text-[11px] font-medium text-[#35543b]"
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

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof LuArrowUpRight;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center gap-2 text-[#c5d8bd]">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate text-xs font-medium">{label}</span>
      </div>
      <p className="truncate text-xl font-extrabold tabular-nums text-white">
        {value}
      </p>
    </div>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-sm text-[#e2eadc]">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--lime)]">
        <LuBadgeCheck className="size-4" aria-hidden="true" />
      </span>
      {text}
    </li>
  );
}

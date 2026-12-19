import Link from "next/link";
import {
  LuBookOpenCheck,
  LuChevronRight,
  LuMessageSquareText,
  LuSparkles,
  LuUsersRound,
} from "react-icons/lu";

import { ProfileSubpageShell } from "@/features/profile/components/profile-subpage-shell";

const HIGHLIGHTS = [
  {
    icon: LuBookOpenCheck,
    title: "Daily sales & credit",
    description:
      "Record cash sales, partial payments, and credit balances in seconds—no paper ledger needed.",
  },
  {
    icon: LuUsersRound,
    title: "Customer balances",
    description:
      "See who owes you at a glance and follow up with WhatsApp, SMS, or email reminders.",
  },
  {
    icon: LuSparkles,
    title: "BallyAI insights",
    description:
      "Ask plain-language questions about any customer, repayment, or sales trend.",
  },
];

export default function AboutBalanceMePage() {
  return (
    <ProfileSubpageShell title="About BalanceMe">
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--forest)] text-xl font-black text-[var(--lime)]">
            b.
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold tracking-tight text-[var(--ink)]">
                BalanceMe
              </h2>
              <span className="rounded-md bg-[var(--subtle-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--forest)]">
                v0.1.0
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">
              A clearer picture of your everyday business
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          BalanceMe is built for everyday business owners who want a simple,
          reliable way to track sales, manage customer credit, and stay on top
          of every naira owed.
        </p>
      </section>

      <section aria-labelledby="highlights-heading">
        <h2
          id="highlights-heading"
          className="mb-2 px-0.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]"
        >
          What it helps you do
        </h2>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 px-4 py-3.5 ${
                  index > 0 ? "border-t border-[var(--line)]" : ""
                }`}
              >
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--subtle-surface)] text-[var(--forest)]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="more-links-heading">
        <h2
          id="more-links-heading"
          className="mb-2 px-0.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]"
        >
          More information
        </h2>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <Link
            href="/profile/help"
            className="flex items-center justify-between px-4 py-3.5 text-sm font-bold text-[var(--ink)] transition-colors active:bg-[var(--subtle-surface)]"
          >
            <span className="flex items-center gap-2.5">
              <LuMessageSquareText
                className="size-4 text-[var(--forest)]"
                aria-hidden="true"
              />
              Help &amp; support
            </span>
            <LuChevronRight
              className="size-4 text-[var(--muted)]"
              aria-hidden="true"
            />
          </Link>
          <div className="border-t border-[var(--line)]" />
          <Link
            href="/profile/privacy"
            className="flex items-center justify-between px-4 py-3.5 text-sm font-bold text-[var(--ink)] transition-colors active:bg-[var(--subtle-surface)]"
          >
            <span>Privacy &amp; data</span>
            <LuChevronRight
              className="size-4 text-[var(--muted)]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </ProfileSubpageShell>
  );
}


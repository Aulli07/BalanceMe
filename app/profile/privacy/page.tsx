import Link from "next/link";
import {
  LuDatabase,
  LuLockKeyhole,
  LuShieldCheck,
  LuUserCheck,
} from "react-icons/lu";

import { ProfileSubpageShell } from "@/features/profile/components/profile-subpage-shell";

const PRIVACY_PRINCIPLES = [
  {
    icon: LuLockKeyhole,
    title: "Your records belong to you",
    description:
      "Your sales entries, repayments, receipts, and customer balances are used solely to keep your business ledger organized and up to date.",
  },
  {
    icon: LuUserCheck,
    title: "Customer details stay private",
    description:
      "Customer names, phone numbers, and emails are only used to display their ledger and send reminders you choose to trigger.",
  },
  {
    icon: LuDatabase,
    title: "Voice & AI processing",
    description:
      "Voice notes and BallyAI questions are processed only to transcribe entries or answer questions about your business data.",
  },
];

export default function PrivacyAndDataPage() {
  return (
    <ProfileSubpageShell title="Privacy & data">
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--lime)] text-[var(--forest)]">
            <LuShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-extrabold text-[var(--ink)]">
              Built to respect your records
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              Understand how your records stay yours
            </p>
          </div>
        </div>
        <p className="mt-3.5 text-sm leading-relaxed text-[var(--muted)]">
          We keep only the information needed to run your BalanceMe ledger,
          track customer balances, and give you clear business insights.
        </p>
      </section>

      <section aria-labelledby="principles-heading">
        <h2
          id="principles-heading"
          className="mb-2 px-0.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]"
        >
          How we handle data
        </h2>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {PRIVACY_PRINCIPLES.map((item, index) => {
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

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <h2 className="text-sm font-bold text-[var(--ink)]">
          Manage your information
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
          You can update your personal and business details anytime in{" "}
          <Link
            href="/profile/business-details"
            className="font-bold text-[var(--forest)] underline underline-offset-2"
          >
            Business details
          </Link>
          , or email{" "}
          <a
            href="mailto:support@balanceme.app?subject=BalanceMe%20Data%20Request"
            className="font-bold text-[var(--forest)] underline underline-offset-2"
          >
            support@balanceme.app
          </a>{" "}
          for data export or deletion requests.
        </p>
      </section>
    </ProfileSubpageShell>
  );
}


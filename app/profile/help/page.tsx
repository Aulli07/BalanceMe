import Link from "next/link";
import { LuChevronRight, LuMail, LuSparkles } from "react-icons/lu";

import {
  HelpFaqList,
  type HelpFaqItem,
} from "@/features/profile/components/help-faq-list";
import { ProfileSubpageShell } from "@/features/profile/components/profile-subpage-shell";

const FAQ_ITEMS: HelpFaqItem[] = [
  {
    id: "record-credit-sale",
    question: "How do I record a sale on credit or partial payment?",
    answer:
      "Tap the + button in the bottom bar to add a new entry. Enter the product description, total price, and the amount paid now—BalanceMe automatically tracks the remaining balance owed by that customer.",
  },
  {
    id: "debt-repayments",
    question: "How do repayments clear existing customer debts?",
    answer:
      "When a customer pays back money they owe, record a repayment under their profile or via Add Entry. Payments are allocated against their unpaid sales so your total owed balance stays accurate.",
  },
  {
    id: "reminders",
    question: "How do customer payment reminders work?",
    answer:
      "Open any customer's profile to set a reminder date and note, or send a quick follow-up via WhatsApp, SMS, or email using the details saved on their profile.",
  },
  {
    id: "business-details",
    question: "Where do I update my business name or contact info?",
    answer:
      "Go to Profile → Business details to update your full name, email, phone number, business name, category, and address at any time.",
  },
  {
    id: "bally-ai",
    question: "What can I ask BallyAI?",
    answer:
      "You can ask BallyAI about recent sales, customers who owe the most, payment history, or quick summaries of how your business is doing.",
  },
];

export default function HelpAndSupportPage() {
  return (
    <ProfileSubpageShell title="Help & support">
      <p className="text-sm leading-relaxed text-[var(--muted)]">
        Find quick answers to common questions or reach out when you need a
        hand.
      </p>

      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="mb-2 px-0.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]"
        >
          Common questions
        </h2>
        <HelpFaqList items={FAQ_ITEMS} />
      </section>

      <section aria-labelledby="contact-heading">
        <h2
          id="contact-heading"
          className="mb-2 px-0.5 text-xs font-bold uppercase tracking-wide text-[var(--muted)]"
        >
          Get in touch
        </h2>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <a
            href="mailto:support@balanceme.app?subject=BalanceMe%20Support"
            className="flex items-center gap-3 px-4 py-3.5 transition-colors active:bg-[var(--subtle-surface)]"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--subtle-surface)] text-[var(--forest)]">
              <LuMail className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-[var(--ink)]">
                Email support
              </span>
              <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
                support@balanceme.app
              </span>
            </span>
            <LuChevronRight
              className="size-4 shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />
          </a>

          <div className="border-t border-[var(--line)]" />

          <Link
            href="/ai-chat"
            className="flex items-center gap-3 px-4 py-3.5 transition-colors active:bg-[var(--subtle-surface)]"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--lime)] text-[var(--forest)]">
              <LuSparkles className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-[var(--ink)]">
                Ask BallyAI
              </span>
              <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
                Get instant help with your records
              </span>
            </span>
            <LuChevronRight
              className="size-4 shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </ProfileSubpageShell>
  );
}


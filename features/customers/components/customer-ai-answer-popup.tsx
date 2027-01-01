"use client";

import { LuBot, LuX } from "react-icons/lu";

export function CustomerAiAnswerPopup({
  customerName,
  suggestion,
  onClose,
}: {
  customerName: string;
  suggestion: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#142019]/55 p-5 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-ai-answer-title"
        className="relative w-full max-w-md rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 text-[var(--ink)] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close BallyAI answer"
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-red-50 text-red-600 transition-colors hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/60"
        >
          <LuX className="size-5" strokeWidth={2.5} aria-hidden="true" />
        </button>

        <span className="grid size-11 place-items-center rounded-2xl bg-[var(--subtle-surface)] text-[var(--forest)]">
          <LuBot className="size-6" aria-hidden="true" />
        </span>
        <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
          Your question
        </p>
        <h2
          id="customer-ai-answer-title"
          className="mt-1 pr-8 text-lg font-extrabold leading-snug text-[var(--forest-dark)]"
        >
          {suggestion}
        </h2>

        <div className="mt-5 rounded-2xl border border-[#dfe8cf] bg-[#f4f8ec] p-4 dark:border-[var(--line)] dark:bg-[var(--subtle-surface)]">
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            BallyAI isn&apos;t available yet. Once it launches, it will help you
            understand {customerName}&apos;s sales, repayments, balance, and
            payment history. For now, the transaction history on this page is
            your source of truth.
          </p>
        </div>
      </section>
    </div>
  );
}

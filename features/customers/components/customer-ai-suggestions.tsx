"use client";

import { useState } from "react";
import {
  LuArrowUpRight,
  LuBot,
  LuCircleDollarSign,
  LuMessageCircle,
  LuReceiptText,
  LuSparkles,
  LuTrendingUp,
  LuWallet,
} from "react-icons/lu";

import { CustomerAiAnswerPopup } from "./customer-ai-answer-popup";

const DECORATIVE_ICONS = [
  { Icon: LuSparkles, className: "left-[8%] top-8 rotate-[-12deg]" },
  { Icon: LuTrendingUp, className: "right-[10%] top-10 rotate-6" },
  { Icon: LuCircleDollarSign, className: "bottom-8 left-[13%] rotate-6" },
  { Icon: LuMessageCircle, className: "bottom-7 right-[12%] rotate-[-8deg]" },
  { Icon: LuReceiptText, className: "left-1/2 top-5 -translate-x-1/2" },
  { Icon: LuWallet, className: "bottom-4 left-1/2 -translate-x-1/2" },
];

const SUGGESTION_LAYOUTS = [
  "-translate-y-1 rotate-[-2deg]",
  "translate-y-2 rotate-1",
  "translate-x-1 rotate-[-1deg]",
  "-translate-y-2 rotate-2",
  "translate-y-1 rotate-[-2deg]",
  "-translate-x-1 rotate-1",
  "translate-y-2 rotate-[-1deg]",
  "-translate-y-1 rotate-2",
];

const SUGGESTIONS = [
  "Summarise this customer’s balance",
  "What has this customer paid so far?",
  "Review their recent purchases",
  "Which payments are still outstanding?",
  "How has their balance changed?",
  "Are they paying consistently?",
  "Suggest a friendly payment reminder",
  "Give me a transaction overview",
];

export function CustomerAiSuggestions({
  customerName,
}: {
  customerName: string;
}) {
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(
    null,
  );

  return (
    <>
      <section
        className="relative mt-7 overflow-hidden rounded-3xl border border-[#dfe8cf] bg-gradient-to-br from-[#f2f7e6] via-[var(--surface)] to-[#fff4ee] p-5 dark:border-[var(--line)] dark:from-[var(--subtle-surface)] dark:via-[var(--surface)] dark:to-[var(--subtle-surface)]"
        aria-labelledby="customer-ai-heading"
      >
        {DECORATIVE_ICONS.map(({ Icon, className }, index) => (
          <Icon
            key={index}
            className={`pointer-events-none absolute size-5 text-[var(--forest)] opacity-15 ${className}`}
            aria-hidden="true"
          />
        ))}

        <div className="relative z-10 mx-auto max-w-md text-center">
          <span className="mx-auto grid size-10 place-items-center rounded-xl bg-[var(--forest)] text-[var(--lime)] shadow-sm">
            <LuBot className="size-5" aria-hidden="true" />
          </span>
          <h2
            id="customer-ai-heading"
            className="mt-3 text-lg font-extrabold tracking-tight text-[var(--forest-dark)]"
          >
            Talk to BallyAI about {customerName}
          </h2>
          <p className="mt-1 text-xs font-medium text-[var(--muted)]">
            Pick a question to preview a customer insight
          </p>
        </div>

        <div
          className="relative z-10 mx-auto mt-5 flex min-h-40 max-w-xl flex-wrap items-center justify-center gap-x-2.5 gap-y-3 px-1 py-2"
          aria-label="Suggested questions about this customer"
        >
          {SUGGESTIONS.map((suggestion, index) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setSelectedSuggestion(suggestion)}
              className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/95 px-3.5 py-2.5 text-left text-[11px] font-bold leading-tight text-[var(--forest)] shadow-sm transition duration-200 hover:-translate-y-1 hover:rotate-0 hover:border-[#cbd9b5] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] active:scale-[.98] ${SUGGESTION_LAYOUTS[index]}`}
            >
              <span>{suggestion}</span>
              <LuArrowUpRight
                className="size-3.5 shrink-0 opacity-60"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {selectedSuggestion && (
        <CustomerAiAnswerPopup
          customerName={customerName}
          suggestion={selectedSuggestion}
          onClose={() => setSelectedSuggestion(null)}
        />
      )}
    </>
  );
}

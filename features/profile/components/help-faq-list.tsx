"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

export interface HelpFaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Expandable FAQ list for the Help & support page.
 */
export function HelpFaqList({ items }: { items: HelpFaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
      {items.map((item, index) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={index > 0 ? "border-t border-[var(--line)]" : undefined}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors active:bg-[var(--subtle-surface)]"
            >
              <span className="text-sm font-bold leading-snug text-[var(--ink)]">
                {item.question}
              </span>
              <LuChevronDown
                className={`size-4 shrink-0 text-[var(--muted)] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="px-4 pb-4 text-xs leading-relaxed text-[var(--muted)]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


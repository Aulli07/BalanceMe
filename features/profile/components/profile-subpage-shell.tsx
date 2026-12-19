import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowLeft } from "react-icons/lu";

/**
 * Shared layout shell and back-navigation header for `/profile/*` subpages.
 */
export function ProfileSubpageShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[var(--paper)] px-5 pb-28 text-[var(--ink)]">
      <header className="mx-auto flex max-w-xl items-center gap-3 py-3">
        <Link
          href="/profile"
          aria-label="Back to profile"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--forest)] transition-colors hover:bg-[var(--forest)]/10 active:scale-95"
        >
          <LuArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-extrabold text-[var(--ink)]">{title}</h1>
      </header>

      <div className="mx-auto max-w-xl space-y-6 pt-2">{children}</div>
    </main>
  );
}


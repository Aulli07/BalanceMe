"use client";

import { LuArrowLeft, LuSearch } from "react-icons/lu";
import Link from "next/link";



export function NotificationsHeader({
  query,
  onQueryChange,
  hasUnread,
  markingAllRead,
  onMarkAllRead,
}: {
  query: string;
  onQueryChange: (query: string) => void;
  hasUnread: boolean;
  markingAllRead: boolean;
  onMarkAllRead: () => void;
}) {
  return (
    <header className="sticky top-0 z-10 bg-[var(--paper)]/95 px-5 pt-6 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          aria-label="Back to dashboard"
          className="grid size-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--forest)] shadow-sm"
        >
          <LuArrowLeft className="size-4" aria-hidden="true" />
        </Link>
        <h1 className="min-w-0 flex-1 text-2xl font-bold tracking-tight text-[var(--forest-dark)]">
          Notifications
        </h1>
        <button
          type="button"
          disabled={!hasUnread || markingAllRead}
          onClick={onMarkAllRead}
          className="shrink-0 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--forest)] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {markingAllRead ? "Marking…" : "Mark all read"}
        </button>
      </div>

      <label className="mt-5 flex h-12 items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[var(--muted)] shadow-sm shadow-[var(--forest)]/5 focus-within:border-[var(--forest-soft)] focus-within:ring-4 focus-within:ring-[var(--lime)]/20">
        <LuSearch className="size-4.5 shrink-0" aria-hidden="true" />
        <span className="sr-only">Search notifications</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search notifications"
          className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
        />
      </label>
    </header>
  );
}

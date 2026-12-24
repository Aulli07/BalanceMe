import { LuUsersRound } from "react-icons/lu";

export function NoCustomersUi() {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 text-center">
      <LuUsersRound className="size-7 text-[var(--muted)]" aria-hidden="true" />
      <p className="mt-3 text-sm font-bold text-[var(--ink)]">
        No customers available
      </p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-[var(--muted)]">
        Add a customer or try a different search or filter.
      </p>
    </div>
  );
}


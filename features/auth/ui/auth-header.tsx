import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

export function AuthHeader() {
  return (
    <header className="relative flex h-16 items-center justify-center border-b border-[var(--line)] px-5">
      <Link
        href="/"
        aria-label="Back to BalanceMe home"
        className="absolute left-5 grid size-9 place-items-center rounded-lg text-[var(--ink)] transition-colors hover:bg-[var(--subtle-surface)]"
      >
        <LuArrowLeft aria-hidden="true" className="size-5" />
      </Link>
      <Link href="/" className="flex items-center gap-2 text-[var(--ink)]">
        <span className="grid size-9 place-items-center rounded-xl bg-[var(--forest)] text-lg font-black text-[var(--lime)]">
          b.
        </span>
        <span className="text-lg font-extrabold tracking-tight">BalanceMe</span>
      </Link>
    </header>
  );
}
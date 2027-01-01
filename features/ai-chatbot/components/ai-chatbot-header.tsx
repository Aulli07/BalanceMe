import { LuArrowLeft } from "react-icons/lu";
import Link from "next/link";


export function AiChatbotHeader() {
  return (
    <header className="flex h-17 items-center justify-between border-b border-[var(--line)] bg-[var(--paper)] px-5">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/dashboard"
          aria-label="Go back"
          className="grid size-8 shrink-0 place-items-center rounded-full text-[var(--forest-soft)] transition-transform active:scale-90"
        >
          <LuArrowLeft className="size-5" strokeWidth={2} aria-hidden="true" />
        </Link>

        <h1 className="truncate text-xl font-extrabold tracking-tight text-[var(--forest-dark)]">
          BallyAI
        </h1>
      </div>

    </header>
  );
}

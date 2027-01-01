import { LuBot } from "react-icons/lu";

export function AiChatbot() {
  return (
    <main className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center bg-[var(--paper)] px-5 pb-16 text-[var(--ink)]">
      <section
        className="w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[var(--surface)] px-6 py-8 text-center shadow-sm"
        aria-labelledby="ai-coming-soon-title"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[var(--subtle-surface)] text-[var(--forest)]">
          <LuBot className="size-7" aria-hidden="true" />
        </span>
        <h2
          id="ai-coming-soon-title"
          className="mt-5 text-xl font-extrabold tracking-tight text-[var(--forest-dark)]"
        >
          BallyAI isn&apos;t out yet
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          We&apos;re working on a helpful business assistant. Please check back
          soon.
        </p>
      </section>
    </main>
  );
}

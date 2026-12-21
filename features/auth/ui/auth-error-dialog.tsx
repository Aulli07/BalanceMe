"use client";

import { useEffect, useRef } from "react";

type AuthErrorDialogProps = {
  message?: string;
  onClose: () => void;
};

export function AuthErrorDialog({
  message,
  onClose,
}: AuthErrorDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (message && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [message]);

  if (!message) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="auth-error-title"
      aria-describedby="auth-error-message"
      className="m-auto w-[calc(100%-3rem)] max-w-md rounded-2xl bg-transparent p-0 text-[var(--ink)] backdrop:bg-black/50"
    >
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
        <h2
          id="auth-error-title"
          className="text-lg font-bold text-[var(--ink)]"
        >
          Unable to continue
        </h2>
        <p
          id="auth-error-message"
          className="mt-2 text-sm leading-6 text-[var(--muted)]"
        >
          {message}
        </p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="mt-5 min-h-10 rounded-lg bg-[var(--forest-dark)] px-4 py-2 text-sm font-semibold text-white"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}

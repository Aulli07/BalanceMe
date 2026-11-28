import { LuX } from "react-icons/lu";

export function EntryValidationError({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 px-5">
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="entry-validation-error-title"
        className="relative w-[75%] max-w-sm rounded-2xl bg-[var(--surface)] px-5 py-7 pr-12 text-left text-[var(--ink)] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close validation message"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-[var(--muted)] hover:bg-[#eef3e8]"
        >
          <LuX className="size-5" aria-hidden="true" />
        </button>
        <h2
          id="entry-validation-error-title"
          className="text-lg font-extrabold " 
        >
          Check this entry
        </h2>
        <p className="mt-2 text-sm font-medium text-[#a43826]">{message}</p>
      </section>
    </div>
  );
}

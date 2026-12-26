import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LuPencil, LuPin, LuTrash2, LuX } from "react-icons/lu";
import type { CustomerListItem } from "../types/customer-list";

export function CustomerActionBox({
  open,
  setOpen,
  customer,
  onEdit,
  onTogglePin,
  onDelete,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  customer: CustomerListItem | null;
  onEdit: () => void;
  onTogglePin: () => Promise<{ error: string | null }>;
  onDelete: () => Promise<{ error: string | null }>;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pending) setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open, pending, setOpen]);

  if (typeof document === "undefined") return null;

  async function runAction(action: () => Promise<{ error: string | null }>) {
    setPending(true);
    setError("");
    try {
      const result = await action();
      if (result.error) {
        setError(result.error);
        return;
      }
      setOpen(false);
    } catch {
      setError("Could not update this customer. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && customer && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end bg-black/40 dark:bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            if (!pending) setOpen(false);
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-actions-heading"
            className="w-full rounded-t-[2rem] bg-[var(--surface)] px-5 pb-8 pt-4 text-[var(--ink)]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="customer-actions-heading" className="text-lg font-extrabold">
                {customer.name}
              </h2>
              <button
                type="button"
                aria-label="Close customer actions"
                disabled={pending}
                onClick={() => setOpen(false)}
                className="grid size-10 place-items-center rounded-xl bg-[var(--subtle-surface)] text-[var(--forest)] disabled:opacity-50"
              >
                <LuX className="size-5" />
              </button>
            </div>
            <div className="mt-4 grid gap-2">
              <button
                type="button"
                disabled={pending}
                onClick={onEdit}
                className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-left font-semibold hover:bg-[var(--subtle-surface)] disabled:opacity-50"
              >
                <LuPencil className="size-5" />
                Edit customer
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => void runAction(onTogglePin)}
                className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-left font-semibold hover:bg-[var(--subtle-surface)] disabled:opacity-50"
              >
                <LuPin className="size-5" />
                {customer.pinned ? "Unpin customer" : "Pin customer"}
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => void runAction(() => onDelete())}
                className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-left font-semibold text-[var(--cancel-red)] hover:bg-[var(--subtle-surface)] disabled:opacity-50"
              >
                <LuTrash2 className="size-5" />
                {pending ? "Working…" : "Delete customer"}
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-[var(--cancel-red)]">
                {error}
              </p>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
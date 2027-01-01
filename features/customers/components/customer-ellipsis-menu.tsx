"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LuEllipsisVertical, LuPencil, LuPin, LuTrash2 } from "react-icons/lu";

import {
  deleteCustomerAction,
  setCustomerPinnedAction,
} from "../services/customer-actions";
import type { CustomerListItem } from "../types/customer-list";


// This component renders an ellipsis menu for customer actions such as editing, pinning/unpinning, and deleting a customer. 
// It manages the open/close state of the menu, handles outside clicks and escape key presses to close the menu, and runs the respective actions when buttons are clicked.

export function CustomerEllipsisMenu({
  customer,
  onEdit,
}: {
  customer: CustomerListItem;
  onEdit: () => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Handle outside clicks
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    // Handle escape key press
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !pending) setOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, pending]);

  // This is for running the different actions like a function that does for all
  async function runAction(
    action: () => Promise<{ error: string | null }>,
  ) {
    setPending(true);
    try {
      const result = await action();
      if (!result.error) {
        setOpen(false);
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={`Actions for ${customer.name}`}
        aria-expanded={open}
        className="grid size-8 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)]"
        onClick={() => setOpen((current) => !current)}
      >
        <LuEllipsisVertical className="size-5" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute right-0 top-9 z-30 w-32 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-1 shadow-lg">
          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
          >
            <LuPencil className="size-4" /> Edit
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              void runAction(() =>
                setCustomerPinnedAction(customer.id, !customer.pinned),
              )
            }
            className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
          >
            <LuPin className="size-4" />
            {customer.pinned ? "Unpin" : "Pin"}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              void runAction(() => deleteCustomerAction(customer.id))
            }
            className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#a43826] hover:bg-[#a43826]/10 disabled:opacity-50"
          >
            <LuTrash2 className="size-4" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

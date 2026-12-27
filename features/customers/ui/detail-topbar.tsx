"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LuArrowLeft,
  LuDownload,
  LuEllipsisVertical,
  LuPencil,
  LuTrash2,
} from "react-icons/lu";

import { AddCustomerSheet } from "../components/add-customer-sheet";
import { exportCustomerHistory } from "../selectors/export-customer-history";
import { deleteCustomerAction } from "../services/customer-actions";
import type { CustomerDetailData } from "../types/types";

export function DetailTopbar({
  customer,
  stats,
  transactions,
}: Pick<CustomerDetailData, "customer" | "stats" | "transactions">) {
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !pending) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, pending]);

  async function handleDelete() {
    setPending(true);
    setError("");
    try {
      const result = await deleteCustomerAction(customer.id);
      if (result.error) {
        setError(result.error);
        return;
      }
      setMenuOpen(false);
      router.push("/customers");
      router.refresh();
    } catch {
      setError("Could not delete this customer. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <header className="flex items-center justify-between">
      <Link
        href="/customers"
        className="grid size-10 place-items-center rounded-full bg-[var(--surface)] text-[var(--forest)] shadow-sm"
        aria-label="Back to customers"
      >
        <LuArrowLeft className="size-5" />
      </Link>
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => {
            setError("");
            setMenuOpen((open) => !open);
          }}
          className="grid size-10 place-items-center rounded-full bg-[var(--surface)] text-[var(--forest)] shadow-sm"
          aria-label="Customer options"
          aria-expanded={menuOpen}
        >
          <LuEllipsisVertical className="size-5" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 top-11 z-20 w-32 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-1 shadow-lg">
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                setMenuOpen(false);
                setError("");
                setEditOpen(true);
              }}
              className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
            >
              <LuPencil className="size-4" /> Edit
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                setMenuOpen(false);
                setError("");
                exportCustomerHistory({ customer, stats, transactions });
              }}
              className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
            >
              <LuDownload className="size-4" /> Export
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => void handleDelete()}
              className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#a43826] hover:bg-[#a43826]/10 disabled:opacity-50"
            >
              <LuTrash2 /> {pending ? "Deleting…" : "Delete customer"}
            </button>
            {error && (
              <p
                role="alert"
                className="border-t border-[var(--line)] px-3 py-2 text-xs font-medium text-[var(--cancel-red)]"
              >
                {error}
              </p>
            )}
          </div>
        )}
      </div>

      <AddCustomerSheet
        key={customer.id}
        open={editOpen}
        setOpen={setEditOpen}
        customer={customer}
        onCustomerAdded={() => router.refresh()}
      />
    </header>
  );
}

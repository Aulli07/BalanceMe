import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { LuEllipsisVertical, LuPencil, LuPin, LuTrash2 } from "react-icons/lu";

import { AddCustomerSheet } from "./add-customer-sheet";
import {
  deleteCustomerAction,
  setCustomerPinnedAction,
} from "../services/customer-actions";
import { getOwingAgeLabel } from "@/features/dashboard/utils/get-dash-utils";
import { getInitialsOfName } from "@/shared/utils/get-initials";
import type { CustomerListItem } from "../types/customer-list";
import { NoCustomersUi } from "../ui/no-customers";

export function CustomerSummary({
  visibleCustomers,
}: {
  visibleCustomers: CustomerListItem[];
}) {
  const router = useRouter();
  const [activeCustomer, setActiveCustomer] = useState<CustomerListItem | null>(
    null,
  );
  const [editingCustomer, setEditingCustomer] =
    useState<CustomerListItem | null>(null);
  const [pending, setPending] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeCustomer) return;

    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveCustomer(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !pending) setActiveCustomer(null);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeCustomer, pending]);

  if (visibleCustomers.length === 0) {
    return (
      <div className="mt-5">
        <NoCustomersUi />
      </div>
    );
  }

  return (
    <div className="mt-5 grid gap-3">
      {visibleCustomers.map((customer) => (
        <div
          key={customer.id}
          className="flex w-full items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left shadow-xs transition-colors"
        >
          <Link
            href={`/customers/${customer.id}`}
            className="flex min-w-0 flex-1 items-center gap-3"
            aria-label={`View ${customer.name}`}
          >
            {customer.avatarUrl ? (
              <Image
                src={customer.avatarUrl}
                alt=""
                width={44}
                height={44}
                className="size-11 shrink-0 rounded-full object-cover ring-1 ring-[var(--line)]"
              />
            ) : (
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--subtle-surface)] text-base font-extrabold text-[var(--forest)]">
                {getInitialsOfName(customer.name)}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 truncate text-sm font-extrabold text-[var(--ink)]">
                <span className="truncate">{customer.name} </span>
                {customer.pinned && (
                  <LuPin
                    className="size-4 shrink-0 text-[var(--forest)]"
                    aria-label="Pinned customer"
                  />
                )}
              </span>
            </span>
            {customer.oldestOutstandingAt ? (
              <span className="shrink-0 rounded-lg border border-[var(--cancel-red)]/30 dark:bg-[var(--bg-red)] px-2.5 py-1.5 text-right text-[11px] font-bold text-[var(--cancel-red)]">
                {getOwingAgeLabel(customer.oldestOutstandingAt)}
              </span>
            ) : (
              <span className="shrink-0 rounded-lg bg-[var(--subtle-surface)] px-2.5 py-1 text-right text-xs font-bold text-[var(--forest)]">
                Settled
              </span>
            )}
          </Link>
          <div
            ref={activeCustomer?.id === customer.id ? menuRef : undefined}
            className="relative shrink-0"
          >
            <button
              type="button"
              aria-label={`Actions for ${customer.name}`}
              aria-expanded={activeCustomer?.id === customer.id}
              className="grid size-8 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--line)] hover:text-[var(--ink)]"
              onClick={() =>
                setActiveCustomer((current) =>
                  current?.id === customer.id ? null : customer,
                )
              }
            >
              <LuEllipsisVertical className="size-5" aria-hidden="true" />
            </button>

            {activeCustomer?.id === customer.id && (
              <div className="absolute right-0 top-9 z-30 w-32 rounded-lg border border-[var(--line)] bg-[var(--paper)] p-1 shadow-lg">
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => {
                    setEditingCustomer(customer);
                    setActiveCustomer(null);
                  }}
                  className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
                >
                  <LuPencil className="size-4" /> Edit
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={async () => {
                    setPending(true);
                    const result = await setCustomerPinnedAction(
                      customer.id,
                      !customer.pinned,
                    );
                    setPending(false);
                    if (!result.error) {
                      setActiveCustomer(null);
                      router.refresh();
                    }
                  }}
                  className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--line)] disabled:opacity-50"
                >
                  <LuPin className="size-4" />
                  {customer.pinned ? "Unpin" : "Pin"}
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={async () => {
                    setPending(true);
                    const result = await deleteCustomerAction(customer.id);
                    setPending(false);
                    if (!result.error) {
                      setActiveCustomer(null);
                      router.refresh();
                    }
                  }}
                  className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#a43826] hover:bg-[#a43826]/10 disabled:opacity-50"
                >
                  <LuTrash2 className="size-4" /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
      <AddCustomerSheet
        key={editingCustomer?.id ?? "edit-customer"}
        open={editingCustomer !== null}
        setOpen={(open) => {
          if (!open) setEditingCustomer(null);
        }}
        customer={editingCustomer ?? undefined}
        onCustomerAdded={() => {
          setEditingCustomer(null);
          router.refresh();
        }}
      />
    </div>
  );
}

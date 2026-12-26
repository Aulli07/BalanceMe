import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { LuEllipsis, LuPin } from "react-icons/lu";

import { AddCustomerSheet } from "./add-customer-sheet";
import {
  deleteCustomerAction,
  setCustomerPinnedAction,
} from "../services/customer-actions";
import { getOwingAgeLabel } from "@/features/dashboard/utils/get-dash-utils";
import { getInitialsOfName } from "@/shared/utils/get-initials";
import type { CustomerListItem } from "../types/customer-list";
import { NoCustomersUi } from "../ui/no-customers";
import { CustomerActionBox } from "./customer-action-box";

export function CustomerSummary({
  visibleCustomers,
}: {
  visibleCustomers: CustomerListItem[];
}) {
  const router = useRouter();
  const [activeCustomer, setActiveCustomer] =
    useState<CustomerListItem | null>(null);
  const [editingCustomer, setEditingCustomer] =
    useState<CustomerListItem | null>(null);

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
          <button
            type="button"
            aria-label={`Actions for ${customer.name}`}
            className="grid size-9 shrink-0 place-items-center rounded-xl text-[var(--forest)] hover:bg-[var(--subtle-surface)]"
            onClick={() => setActiveCustomer(customer)}
          >
            <LuEllipsis className="size-5" aria-hidden="true" />
          </button>
        </div>
      ))}
      <CustomerActionBox
        open={activeCustomer !== null}
        setOpen={(open) => {
          if (!open) setActiveCustomer(null);
        }}
        customer={activeCustomer}
        onEdit={() => {
          setEditingCustomer(activeCustomer);
          setActiveCustomer(null);
        }}
        onTogglePin={async () => {
          if (!activeCustomer) return { error: "Customer not found." };
          const result = await setCustomerPinnedAction(
            activeCustomer.id,
            !activeCustomer.pinned,
          );
          if (!result.error) router.refresh();
          return result;
        }}
        onDelete={async () => {
          if (!activeCustomer) return { error: "Customer not found." };
          const result = await deleteCustomerAction(activeCustomer.id);
          if (!result.error) router.refresh();
          return result;
        }}
      />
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

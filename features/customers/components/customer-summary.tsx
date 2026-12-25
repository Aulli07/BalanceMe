import Image from "next/image";
import Link from "next/link";
import { LuPin } from "react-icons/lu";

import { getOwingAgeLabel } from "@/features/dashboard/utils/get-dash-utils";
import { getInitialsOfName } from "@/shared/utils/get-initials";
import type { CustomerListItem } from "../types/customer-list";
import { NoCustomersUi } from "../ui/no-customers";

export function CustomerSummary({
  visibleCustomers,
}: {
  visibleCustomers: CustomerListItem[];
}) {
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
        <Link
          href={`/customers/${customer.id}`}
          key={customer.id}
          className="flex w-full items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left shadow-xs transition-colors active:bg-[var(--subtle-surface)]"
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
      ))}
    </div>
  );
}

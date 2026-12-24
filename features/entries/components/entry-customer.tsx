import { useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { LuChevronDown, LuSearch } from "react-icons/lu";

import { filterCustomersByName } from "../selectors/filter-customers-by-name";

import type { Customer } from "@/shared/types/domain";
import { FormType } from "../types/entry-type";

export function EntryCustomer({
  setCustomer,
  customer,
  customers,
}: {
  setCustomer?: FormType["setCustomer"];
  customer?: FormType["customer"];
  customers: Customer[];
}) {
  const [selectedTrigger, setSelectedTrigger] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredCustomers = filterCustomersByName(
    customers,
    searchQuery,
  );

  const closePicker = () => {
    setSelectedTrigger(false);
    setSearchQuery("");
  };

  return (
    <section aria-labelledby="entry-customer-heading">
      <button
        type="button"
        onClick={() => setSelectedTrigger((prev) => !prev)}
        className="flex min-h-15 w-full items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 text-left shadow-sm shadow-[var(--forest)]/5 transition-colors active:border-[var(--forest)]"
      >
        <span className="flex min-w-0 items-center gap-3">
          {customer ? (
            customer.avatarUrl ? (
              <Image
                src={customer.avatarUrl}
                alt=""
                width={40}
                height={40}
                className="size-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--lime)] text-sm font-extrabold text-[var(--forest)] dark:text-[var(--ink)]">
                {customer.name.slice(0, 2)}
              </span>
            )
          ) : null}
          <span className="truncate text-[17px] font-extrabold text-[var(--ink)]">
            {customer ? customer.name : "Choose a customer"}
          </span>
        </span>
        <LuChevronDown
          className="size-6 shrink-0 text-[var(--muted)]"
          aria-hidden="true"
        />
      </button>

      {selectedTrigger &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end bg-black/30 dark:bg-black/70"
            onClick={closePicker}
          >
            <div
              className="flex h-[60dvh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-[var(--surface)] px-5 pb-5 pt-4 text-[var(--ink)] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1.5 w-14 shrink-0 rounded-full bg-[var(--line)]" />
              <div className="mb-3 flex shrink-0 items-center justify-between">
                <h2 className="text-lg font-semibold">Select customer</h2>
                <button
                  type="button"
                  onClick={closePicker}
                  className="rounded-full bg-[var(--paper)] border border-[var(--line)] px-3 py-1 text-sm font-bold text-[var(--forest)]"
                >
                  Close
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain mt-3">
                <div className="grid gap-2 pb-2">
                  {filteredCustomers.map((customer) => (
                    <button
                      key={customer.id}
                      type="button"
                      onClick={() => {
                        setCustomer?.(customer);
                        closePicker();
                      }}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left transition-colors active:bg-[var(--paper)] dark:hover:bg-[var(--forest-dark)]"
                    >
                      <span className="grid size-10 place-items-center rounded-xl bg-[var(--lime)] text-sm font-extrabold text-[var(--forest)] dark:text-[var(--ink)]">
                        {customer.name.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="font-bold">{customer.name}</span>
                    </button>
                  ))}
                  {filteredCustomers.length === 0 && (
                    <p className="rounded-2xl bg-[var(--paper)] px-4 py-5 text-center text-sm font-bold text-[var(--muted)]">
                      No customers found.
                    </p>
                  )}
                </div>
              </div>
              <label className="mt-3 flex shrink-0 items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
                <LuSearch className="size-5 shrink-0 text-[var(--muted)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search customers"
                  className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--muted)]"
                />
              </label>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

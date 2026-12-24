"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { AddCustomerSheet } from "./add-customer-sheet";
import { CustomerFilter } from "./customer-filter";
import { CustomerHeader } from "./customer-header";
import { CustomerInput } from "./customer-input";
import { CustomerSummary } from "./customer-summary";
import { customerFilters } from "../data/customers";
import { filterCustomers } from "../selectors/filter-customers";
import type { CustomerListItem } from "../types/customer-list";

export function CustomersScreen({
  customers,
}: {
  customers: CustomerListItem[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<(typeof customerFilters)[number]>("All");
  const [addOpen, setAddOpen] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleCustomers = filterCustomers(customers, activeFilter).filter(
    (customer) => customer.name.toLowerCase().includes(normalizedQuery),
  );

  return (
    <main className="mt-5 mb-17 bg-[var(--paper)] px-5 text-[var(--ink)]">
      <CustomerHeader onAddCustomer={() => setAddOpen(true)} />
      <CustomerInput value={query} onChange={setQuery} />
      <CustomerFilter
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <CustomerSummary visibleCustomers={visibleCustomers} />
      <AddCustomerSheet
        open={addOpen}
        setOpen={setAddOpen}
        onCustomerAdded={() => router.refresh()}
      />
    </main>
  );
}
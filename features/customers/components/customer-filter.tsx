import { customerFilters } from "../data/customers";

export function CustomerFilter({
  activeFilter,
  onFilterChange,
}: {
  activeFilter: (typeof customerFilters)[number];
  onFilterChange: (filter: (typeof customerFilters)[number]) => void;
}) {
  return (
    <div
      className="mt-3 flex items-center overflow-x-auto gap-2"
      role="group"
      aria-label="Filter notifications"
    >
      {customerFilters.map((filter) => {
        const isActive = activeFilter === filter;

        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              onFilterChange(filter);
            }}
            className={`px-3.5 py-1 rounded-full text-[13px] font-bold transition ${
              isActive
                ? "bg-[var(--forest)] text-[var(--surface)] shadow-sm shadow-[var(--forest)]/20"
                : "text-[var(--muted)] hover:bg-[var(--line)] hover:text-[var(--forest)]"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}

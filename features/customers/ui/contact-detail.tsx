export function ContactDetail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-[var(--forest-contrast)]/10 px-3.5 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--forest-contrast)]/10 text-[var(--lime)]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--forest-contrast)]/55">
          {label}
        </p>
        <p className="truncate text-sm font-bold text-[var(--forest-contrast)]">
          {value}
        </p>
      </div>
    </div>
  );
}
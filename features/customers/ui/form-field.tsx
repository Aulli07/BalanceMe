import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { AddCustomerInput } from "../types/customer-input";

export function FormField({
  icon,
  label,
  placeholder,
  name,
  register,
  errors,
  type = "text",
  required = false,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  name: keyof AddCustomerInput;
  register: UseFormRegister<AddCustomerInput>;
  errors: FieldErrors<AddCustomerInput>;
  type?: string;
  required?: boolean;
}) {
  const id = `customer-${name}`;
  const error = errors[name]?.message;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#e1e7dc] bg-[#fffef9] px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-[var(--forest)]/30">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf3df] text-[var(--forest)]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
          {label}
          {required && <span className="text-red-400"> *</span>}
        </label>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          aria-required={required || undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...register(name)}
          className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[var(--ink)] outline-none placeholder:text-[var(--muted)]/50"
        />
        {error && (
          <p id={`${id}-error`} className="mt-1 text-xs text-red-500">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

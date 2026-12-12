import { LuEye } from "react-icons/lu";
import type {
  FieldPath,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

type AuthFieldProps<TFieldValues extends FieldValues> = {
  label: string;
  placeholder: string;
  type?: string;
  password?: boolean;
  register: UseFormRegister<TFieldValues>;
  name: FieldPath<TFieldValues>;
};

export function AuthField<TFieldValues extends FieldValues = FieldValues>({
  label,
  placeholder,
  type = "text",
  password = false,
  register,
  name,
}: AuthFieldProps<TFieldValues>) {
  return (
    <label className="block text-sm font-semibold text-[var(--ink)]">
      {label}
      <span className="relative mt-2 block">
        <input
          type={type}
          placeholder={placeholder}
          className="h-12 w-full rounded-xl border border-[#d9ddd3] bg-white/90 px-4 pr-11 text-base font-normal text-[#202820] shadow-sm outline-none transition focus:border-[var(--forest-soft)] focus:ring-2 focus:ring-[var(--forest-soft)]/15 placeholder:text-[#858b85]"
          {...(register(name))}
        />
        {password && (
          <LuEye
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-[#828982]"
          />
        )}
      </span>
    </label>
  );
}
export function AmountLabel({
  label,
  value,
  tone = "light",
}: {
  label: string;
  value: number;
  tone?: "light" | "red";
}) {
  const isRed = tone === "red";

  return (
    <div className={`rounded-xl px-3 py-2 ${isRed ? "bg-[var(--bg-red)]" : "bg-[var(--lime)]/10"} border ${isRed ? "border-[var(--bg-red)]" : "border-[var(--lime)]"}`}>
      <p className={`text-[10px] font-bold uppercase tracking-wide ${isRed ? "text-[var(--red)]" : "text-[var(--lime)]"}`}>
        {label}
      </p>
      <p className={`mt-0.5 text-sm font-extrabold ${isRed ? "text-[var(--red)]" : "text-[var(--surface)]"}`}>
        ₦{value.toLocaleString("en-NG")}
      </p>
    </div>
  );
}

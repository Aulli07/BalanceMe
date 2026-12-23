import Image from "next/image";
import { getInitialsOfName } from "@/shared/utils/get-initials";

export function ProfileIntro({
  name,
  businessName,
  avatarUrl,
}: {
  name: string;
  businessName: string;
  avatarUrl?: string;
}) {
  return (
    <section
      className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 shadow-sm shadow-[var(--forest)]/5"
      aria-label="Business profile"
    >
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={name}
          width={72}
          height={72}
          className="relative z-10 size-18 shrink-0 rounded-full border-[3px] border-[var(--surface)] object-cover shadow-sm"
        />
      ) : (
        <div className="relative z-10 grid size-18 shrink-0 place-items-center rounded-full border-[3px] border-[var(--surface)] bg-[var(--lime)] text-2xl font-extrabold tracking-tight text-[var(--forest)] shadow-sm">
          {getInitialsOfName(name)}
        </div>
      )}
      <div className="relative z-10 min-w-0 flex-1">
        {/* <p className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#788872]">
          <LuBadgeCheck className="size-3 text-[#7b9a4b]" aria-hidden="true" />
          Your business profile
        </p> */}
        <p className="truncate text-2xl font-extrabold leading-tight tracking-tight text-[var(--ink)]">
          {name}
        </p>
        <p className="mt-1 truncate text-[15px] font-semibold text-[var(--muted)]">
          {businessName}
        </p>
        {/* <p className="mt-1.5 truncate text-[10px] font-medium text-[#899486]">
          {business?.category ?? "Business"}
          <span aria-hidden="true"> · </span>
          {business?.phone ?? user.phone ?? "No phone number"}
        </p> */}
      </div>
      {/* <button
        type="button"
        className="relative z-10 grid size-10 shrink-0 place-items-center rounded-[10px] border border-[#e5eadc] bg-[#f7f8f1] text-[#536c4b]"
        aria-label="Edit profile"
      >
        <LuUserRound className="size-6" aria-hidden="true" />
      </button> */}
    </section>
  );
}

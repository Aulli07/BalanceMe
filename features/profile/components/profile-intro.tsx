import Image from "next/image";
import { ACTIVE_BUSINESS_ID } from "@/shared/data/domain-mock-data";
import { getBusiness, getUser } from "@/shared/selectors/getters";
import { getInitialsOfName } from "@/shared/utils/get-initials";

export function ProfileIntro() {
  const business = getBusiness(ACTIVE_BUSINESS_ID);
  const user = getUser(ACTIVE_BUSINESS_ID);
  if (!user) return <p>Not found</p>;

  return (
    <section
      className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 shadow-sm shadow-[var(--forest)]/5"
      aria-label="Business profile"
    >
      {user.avatarUrl ? (
        <Image
          src={user.avatarUrl}
          alt={user.fullName}
          width={72}
          height={72}
          className="relative z-10 size-18 shrink-0 rounded-full border-[3px] border-[var(--surface)] object-cover shadow-sm"
        />
      ) : (
        <div className="relative z-10 grid size-18 shrink-0 place-items-center rounded-full border-[3px] border-[var(--surface)] bg-[var(--lime)] text-2xl font-extrabold tracking-tight text-[var(--forest)] shadow-sm">
          {getInitialsOfName(user.fullName)}
        </div>
      )}
      <div className="relative z-10 min-w-0 flex-1">
        {/* <p className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#788872]">
          <LuBadgeCheck className="size-3 text-[#7b9a4b]" aria-hidden="true" />
          Your business profile
        </p> */}
        <p className="truncate text-2xl font-extrabold leading-tight tracking-tight text-[var(--ink)]">
          {user.fullName}
        </p>
        <p className="mt-1 truncate text-[15px] font-semibold text-[var(--muted)]">
          {business?.name ?? "Your business"}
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

import Image from "next/image";
import { LuMessageCircle, LuPhone } from "react-icons/lu";
import type { Customer } from "@/shared/types/domain";
import { getInitialsOfName } from "@/shared/utils/get-initials";
import { normalizeNigerianPhone } from "@/features/customers/utils";

export function CustomerProfile({ customer }: { customer: Customer }) {
  const callNumber = customer.phone?.replace(/[^\d+]/g, "");
  const whatsappNumber = customer.phone
    ? normalizeNigerianPhone(customer.phone)
    : null;
  const customerSince = new Intl.DateTimeFormat("en-NG", {
    month: "short",
    year: "numeric",
  }).format(new Date(customer.createdAt));
  return (
    <section className="mt-6" aria-labelledby="customer-name">
      <div className="flex items-center gap-4">
        {customer.avatarUrl ? (
          <Image
            src={customer.avatarUrl}
            alt={customer.name}
            width={72}
            height={72}
            className="size-[72px] rounded-full object-cover"
          />
        ) : (
          <div className="grid size-[72px] place-items-center rounded-full bg-[var(--forest)] text-xl font-extrabold text-[var(--lime)]">
            {getInitialsOfName(customer.name)}
          </div>
        )}
        <div className="min-w-0">
          <h1
            id="customer-name"
            className="truncate text-2xl font-extrabold tracking-tight"
          >
            {customer.name}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {customer.phone ?? "No phone number saved"}
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--muted)]">
            Customer since {customerSince}
          </p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {callNumber ? (
          <a
            href={`tel:${callNumber}`}
            className="quick-action"
            aria-label={`Call ${customer.name}`}
          >
            <LuPhone aria-hidden="true" /> Call
          </a>
        ) : (
          <span
            className="quick-action cursor-not-allowed opacity-50"
            aria-disabled="true"
            title="Add a phone number to call this customer"
          >
            <LuPhone aria-hidden="true" /> Call
          </span>
        )}
        {whatsappNumber ? (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="quick-action"
            aria-label={`Open WhatsApp chat with ${customer.name}`}
          >
            <LuMessageCircle aria-hidden="true" /> WhatsApp
          </a>
        ) : (
          <span
            className="quick-action cursor-not-allowed opacity-50"
            aria-disabled="true"
            title="Add a phone number to chat on WhatsApp"
          >
            <LuMessageCircle aria-hidden="true" /> WhatsApp
          </span>
        )}
      </div>
    </section>
  );
}

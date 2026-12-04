"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowLeft, LuBuilding2, LuSave, LuUserRound } from "react-icons/lu";

import { ACTIVE_BUSINESS_ID } from "@/shared/data/domain-mock-data";
import {
  getBusiness,
  getUser,
} from "@/shared/selectors/getters";
import { saveChanges } from "@/features/profile/services/update-details";
import { BusinessDetails } from "@/features/profile/types/business-details";


export default function BusinessDetailsPage() {
  const business = getBusiness(ACTIVE_BUSINESS_ID);
  const user = getUser(ACTIVE_BUSINESS_ID);
  const [details, setDetails] = useState<BusinessDetails>({
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    userPhone: user?.phone ?? "",
    businessName: business?.name ?? "",
    category: business?.category ?? "",
    businessPhone: business?.phone ?? "",
    address: business?.address ?? "",
  });
  const [hasChanges, setHasChanges] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  function updateField(field: keyof typeof details, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setHasChanges(true);
    setSaveMessage("");
  }

  if (!business || !user) {
    return (
      <main className="min-h-screen bg-[var(--paper)] px-5 pt-8 text-[var(--ink)]">
        <p>Business details are unavailable.</p>
      </main>
    );
  }

  

  return (
    <main className="min-h-screen bg-[var(--paper)] px-5 pb-32 text-[var(--ink)]">
      <header className="mx-auto flex max-w-xl items-center gap-3 py-3">
        <Link
          href="/profile"
          aria-label="Back to profile"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--forest)] transition-colors hover:bg-[var(--forest)]/10 active:scale-95"
        >
          <LuArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-extrabold text-[var(--ink)]">
          Profile Information
        </h1>
      </header>

      <div className="mx-auto max-w-xl">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            saveChanges(details, ACTIVE_BUSINESS_ID, setHasChanges, setSaveMessage);
          }}
        >
          <section
            className="border-t border-[var(--forest)]/30 py-6"
            aria-labelledby="personal-details-heading"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid size-8.5 place-items-center rounded-lg bg-[var(--lime)] text-[var(--forest)] border border-[var(--forest)]">
                <LuUserRound className="size-5" aria-hidden="true" />
              </span>
              <h2
                id="personal-details-heading"
                className="text-md font-extrabold text-[var(--ink)]"
              >
                Your details
              </h2>
            </div>

            <div className="space-y-4">
              <DetailField
                id="full-name"
                label="Full name"
                value={details.fullName}
                onChange={(value) => updateField("fullName", value)}
              />
              <DetailField
                id="email"
                label="Email address"
                type="email"
                value={details.email}
                onChange={(value) => updateField("email", value)}
              />
              <DetailField
                id="user-phone"
                label="Phone number"
                type="tel"
                value={details.userPhone}
                onChange={(value) => updateField("userPhone", value)}
              />
            </div>
          </section>

          <section
            className="border-t border-[var(--forest)]/20 py-6"
            aria-labelledby="business-details-heading"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid size-8.5 place-items-center rounded-lg bg-[var(--lime)] text-[var(--forest)] border border-[var(--forest)]">
                <LuBuilding2 className="size-5" aria-hidden="true" />
              </span>
              <h2
                id="business-details-heading"
                className="text-md font-extrabold text-[var(--ink)]"
              >
                Your business
              </h2>
            </div>

            <div className="space-y-4">
              <DetailField
                id="business-name"
                label="Business name"
                value={details.businessName}
                onChange={(value) => updateField("businessName", value)}
              />
              <DetailField
                id="business-category"
                label="Business category"
                value={details.category}
                onChange={(value) => updateField("category", value)}
              />
              <DetailField
                id="business-phone"
                label="Business phone"
                type="tel"
                value={details.businessPhone}
                onChange={(value) => updateField("businessPhone", value)}
              />
              <DetailField
                id="business-address"
                label="Business address"
                value={details.address}
                onChange={(value) => updateField("address", value)}
              />
            </div>
          </section>

          <div className="border-t border-[var(--line)] pt-5">
            <button
              type="submit"
              disabled={!hasChanges}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--forest)] px-4 text-sm font-bold text-[var(--paper)] transition-colors hover:bg-[var(--forest-dark)] disabled:cursor-not-allowed disabled:bg-[var(--line)] disabled:text-[var(--muted)]"
            >
              <LuSave className="size-4" aria-hidden="true" />
              Save changes
            </button>
            <p aria-live="polite" className="mt-2 text-center text-sm text-[var(--muted)]">
              {saveMessage}
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}

function DetailField({
  id,
  label,
  value,
  onChange,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel";
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#647362]">
        {label}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--ink)] outline-none transition focus:border-[var(--forest-soft)] focus:ring-2 focus:ring-[var(--forest-soft)]/15"
      />
    </label>
  );
}

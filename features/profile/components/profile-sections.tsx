"use client";

import {
  LuBadgeCheck,
  LuBuilding2,
  LuChevronRight,
  LuCircleHelp,
  LuLogOut,
  LuMessageCircle,
  LuMoon,
  LuSend,
  LuShieldCheck,
} from "react-icons/lu";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useTheme } from "next-themes";
import { authClient } from "@/lib/auth-client";

export function ProfileSections() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  /* The mounted state element is used alongside useEffect due to the light/dark mode changes. 
  Once in effect, it displays the header UI*/
  const [mounted, setMounted] = useState<boolean>(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <section className="mt-5" aria-label="BalanceMe membership">
        <Link
          href="/profile/premium"
          className="flex min-h-16 w-full items-center gap-2.5 rounded-2xl bg-[var(--forest)] px-3 text-left text-[var(--surface)] shadow-md shadow-[var(--forest)]/10 active:scale-[.985]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[var(--lime)] text-[var(--forest)]">
            <LuBadgeCheck className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-extrabold">Go Premium</span>
            <span className="mt-1 block text-[11px] leading-tight text-[var(--lime)]">
              More room to grow your business
            </span>
          </span>
          <span className="rounded-md bg-[var(--lime)] px-1.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[var(--forest-dark)]">
            Explore
          </span>
          <LuChevronRight
            className="size-5 shrink-0 text-[var(--lime)]"
            aria-hidden="true"
          />
        </Link>
      </section>

      <section className="mt-8" aria-labelledby="account-heading">
        <h2
          id="account-heading"
          className="mb-2 px-0.5 text-sm font-bold uppercase tracking-tight text-[var(--muted)]"
        >
          Your account
        </h2>
        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
          <SettingRow
            href="/messages"
            icon={LuSend}
            title="Message owing customers"
            subtitle="Send follow-ups and manage reminders"
          />
          <div className="border-t border-[var(--line)]" />
          <SettingRow
            href="/profile/business-details"
            icon={LuBuilding2}
            title="Business details"
            subtitle="Name, contact and business category"
          />
          <div className="border-t border-[var(--line)]" />
          <SettingRow
            icon={LuMoon}
            title="Change theme"
            subtitle="Make BalanceMe comfortable for you"
            value={theme === "dark" ? "Dark" : "Light"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
        </div>
      </section>

      <section className="mt-8" aria-labelledby="help-heading">
        <h2
          id="help-heading"
          className="mb-2 px-0.5 text-sm font-bold uppercase tracking-tight text-[var(--muted)]"
        >
          Help &amp; information
        </h2>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          <SettingRow
            href="/profile/about"
            icon={LuCircleHelp}
            title="About BalanceMe"
            subtitle="A clearer picture of your everyday business"
          />
          <div className="border-t border-[var(--line)]" />
          <SettingRow
            href="/profile/help"
            icon={LuMessageCircle}
            title="Help & support"
            subtitle="Find answers and get a hand when you need it"
          />
          <div className="border-t border-[var(--line)]" />
          <SettingRow
            href="/profile/privacy"
            icon={LuShieldCheck}
            title="Privacy & data"
            subtitle="Understand how your records stay yours"
          />
        </div>
      </section>

      <section className="mt-8 pb-6" aria-label="Sign out">
        <button
          type="button"
          disabled={isSigningOut}
          onClick={async () => {
            setIsSigningOut(true);
            setSignOutFailed(false);

            try {
              const { error } = await authClient.signOut();
              if (error) throw error;
              router.replace("/");
            } catch {
              setSignOutFailed(true);
              setIsSigningOut(false);
            }
          }}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--red)] px-4 py-3 text-sm font-bold text-[var(--ink)] transition-opacity active:scale-[.985] disabled:cursor-wait disabled:opacity-60"
        >
          <LuLogOut className="size-4" aria-hidden="true" />
          {isSigningOut ? "Signing out…" : "Sign Out"}
        </button>
        {signOutFailed && (
          <p
            className="mt-2 text-center text-xs font-medium text-[var(--red)]"
            role="alert"
          >
            Sign out failed. Please try again.
          </p>
        )}
      </section>
    </>
  );
}

function SettingRow({
  icon: Icon,
  title,
  subtitle,
  value,
  message = false,
  href,
  onClick,
}: {
  icon: typeof LuBuilding2;
  title: string;
  subtitle: string;
  value?: string;
  message?: boolean;
  href?: string;
  onClick?: () => void;
}) {
  const rowClassName =
    "flex min-h-16 w-full items-center gap-2.5 px-3 py-2 text-left transition-colors active:bg-[var(--subtle-surface)]";

  const content = (
    <>
      <span
        className={`grid size-7 shrink-0 place-items-center rounded-[11px] ${message ? "bg-[var(--red)] text-[var(--ink)]" : "bg-[var(--subtle-surface)] text-[var(--forest)]"}`}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-bold leading-tight text-[var(--ink)]">
          {title}
        </span>
        <span className="mt-1 block truncate text-[10px] font-medium leading-tight text-[var(--muted)]">
          {subtitle}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5 text-[var(--muted)]">
        {value && (
          <span className="text-[10px] font-semibold text-[var(--muted)]">
            {value}
          </span>
        )}
        <LuChevronRight className="size-5" aria-hidden="true" />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={rowClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={rowClassName}>
      {content}
    </button>
  );
}

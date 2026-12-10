"use client";

import footerLinks from "@/shared/data/footer-links";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { normalizePath } from "../utils/normalize-path";
import { AddEntry } from "./add-entry";

export function Footer() {
  const pathname = usePathname();
  const [addEntryOpen, setAddEntryOpen] = useState(false);

  const current = normalizePath(pathname);
  if (
    current === "/" ||
    current === "/sign-in" ||
    current === "/sign-up" ||
    current === "/profile/premium"
  ) {
    return null;
  }

  const isActive = (to: string) => {
    const target = normalizePath(to);
    if (target === "/") return current === "/";
    return current === target || current.startsWith(target + "/");
  };

  return (
    <footer className="fixed bottom-0 z-20 w-full border-t border-[#e8eeff] dark:border-none bg-[var(--paper)] px-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full justify-between items-center pb-2 pt-3"
      >
        {footerLinks.map((link) => {
          const active = isActive(link.to);
          const isAddButton = link.title === "Add";

          if (isAddButton) {
            return (
              <button
                key={link.title}
                type="button"
                onClick={() => setAddEntryOpen(true)}
                aria-label={link.title}
                className="-mt-2 grid size-10 place-items-center justify-self-center rounded-xl border-3 border-[var(--forest)] bg=[var(--surface)] text-[var(--forest)] shadow-lg shadow-[#1d4627]/20 transition-transform active:scale-95"
              >
                {link.lightIcon && (
                  <link.lightIcon className="h-7 w-7 font-bold" />
                )}
              </button>
            );
          }

          return (
            <Link
              href={link.to}
              key={link.title}
              type="button"
              aria-label={link.title}
              className={[
                "relative flex flex-col items-center justify-center gap-1 rounded-none bg-transparent py-1 text-[#879287] transition-colors",
                active &&
                  "text-[var(--forest)] before:absolute before:-top-1 before:h-0.5 before:w-7 before:rounded-full before:bg-[var(--forest)] before:content-['']",
              ].join(" ")}
            >
              <span className="sr-only">{link.title}</span>
              <span className="flex items-center justify-center">
                {link.lightIcon && <link.lightIcon className="h-6 w-6" />}
              </span>
            </Link>
          );
        })}
      </nav>
      <AddEntry open={addEntryOpen} setOpen={setAddEntryOpen} />
    </footer>
  );
}

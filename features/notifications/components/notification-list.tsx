"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { LuArrowUpRight, LuClock3 } from "react-icons/lu";
import type { Notification } from "@/shared/types/domain";
import { markNotificationReadAction } from "../services/notification-actions";
import { formatNotificationTime } from "../selectors/format-notif-time";
import { getNotificationHref } from "../selectors/get-notification-href";

export function NotificationList({ notifications }: { notifications: Notification[] }) {
  const router = useRouter();
  const [readingId, setReadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const openNotification = async (
    event: MouseEvent<HTMLAnchorElement>,
    notification: Notification,
    href: string,
  ) => {
    if (!notification.unread) return;

    event.preventDefault();
    if (readingId) return;

    setReadingId(notification.id);
    setError("");
    try {
      // Wait for persistence before navigating so a quick click cannot be lost.
      const result = await markNotificationReadAction(notification.id);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.push(href);
    } catch {
      setError("Could not mark the notification as read. Please try again.");
    } finally {
      setReadingId(null);
    }
  };

  return (
    <section className="space-y-3 px-5 pb-6" aria-live="polite">
      {error && (
        <p role="alert" className="text-sm text-[var(--cancel-red)]">
          {error}
        </p>
      )}
      {notifications.map((notification) => {
        const href = getNotificationHref(notification);

        return (
          <Link
            key={notification.id}
            href={href}
            onClick={(event) =>
              void openNotification(event, notification, href)
            }
            aria-disabled={readingId === notification.id}
            className={`group block rounded-2xl border border-[var(--line)] p-3 shadow-sm shadow-[var(--forest)]/5 transition-all duration-200 hover:border-[var(--forest-soft)] hover:shadow-md hover:shadow-[var(--forest)]/10 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] ${
              notification.unread
                ? "bg-sky-50 dark:bg-blue-950/35"
                : "bg-[var(--surface)]"
            }`}
          >
            <article>
              <div className="flex items-start gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--forest)] text-lg font-extrabold tracking-tighter text-[var(--lime)] transition-transform duration-200 group-hover:scale-105">
                  b.
                </span>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-sm font-bold leading-tight text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--forest)]">
                      {notification.title}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[var(--muted)]">
                    {notification.detail}
                  </p>
                </div>
              </div>

              <div className="ml-10 mt-2.5 flex items-center justify-between">
                <time dateTime={notification.createdAt} className="flex items-center gap-1 text-xs font-semibold text-[var(--muted)]">
                  <LuClock3 className="size-3" aria-hidden="true" />
                  {formatNotificationTime(notification.createdAt)}
                </time>
                <span className="inline-flex h-7 items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 text-xs font-bold text-[var(--forest)] transition-all duration-200 group-hover:border-[var(--forest)] group-hover:bg-[var(--forest)] group-hover:text-[var(--lime)]">
                  View
                  <LuArrowUpRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </article>
          </Link>
        );
      })}

      {notifications.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-5 py-12 text-center">
          <p className="font-bold text-[var(--forest)]">No notifications found</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Try a different search or filter.</p>
        </div>
      )}
    </section>
  );
}

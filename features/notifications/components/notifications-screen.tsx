"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Notification } from "@/shared/types/domain";
import { markAllNotificationsReadAction } from "../services/notification-actions";
import { NotificationFilters } from "./notification-filters";
import { NotificationList } from "./notification-list";
import { NotificationsHeader } from "./notifications-header";
import type { NotificationFilter } from "../constants";
import { getVisibleNotifications } from "../selectors/get-visible-notifs";

export function NotificationsScreen({
  notifications,
}: {
  notifications: Notification[];
}) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("All");
  const [query, setQuery] = useState("");
  const [markingAllRead, setMarkingAllRead] = useState(false);
  const [actionError, setActionError] = useState("");
  const visibleNotifications = useMemo(
    () => getVisibleNotifications(notifications, activeFilter, query),
    [notifications, activeFilter, query],
  );

  // Refresh after the server mutation so every unread state comes from the database.
  const markAllRead = async () => {
    setMarkingAllRead(true);
    setActionError("");
    try {
      const result = await markAllNotificationsReadAction();
      if (result.error) {
        setActionError(result.error);
        return;
      }
      router.refresh();
    } catch {
      setActionError("Could not mark notifications as read. Please try again.");
    } finally {
      setMarkingAllRead(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 text-[var(--ink)]">
      <NotificationsHeader
        query={query}
        onQueryChange={setQuery}
        hasUnread={notifications.some((notification) => notification.unread)}
        markingAllRead={markingAllRead}
        onMarkAllRead={() => void markAllRead()}
      />
      {actionError && (
        <p role="alert" className="px-5 pt-3 text-sm text-[var(--cancel-red)]">
          {actionError}
        </p>
      )}
      <NotificationFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <NotificationList notifications={visibleNotifications} />
    </main>
  );
}

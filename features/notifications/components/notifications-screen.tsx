"use client";

import { useMemo, useState } from "react";
import type { Notification } from "@/shared/types/domain";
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
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("All");
  const [query, setQuery] = useState("");
  const visibleNotifications = useMemo(
    () => getVisibleNotifications(notifications, activeFilter, query),
    [notifications, activeFilter, query],
  );

  return (
    <main className="min-h-screen bg-[var(--paper)] pb-24 text-[var(--ink)]">
      <NotificationsHeader query={query} onQueryChange={setQuery} />
      <NotificationFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <NotificationList notifications={visibleNotifications} />
    </main>
  );
}

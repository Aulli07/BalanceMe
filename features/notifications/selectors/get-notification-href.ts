import type { Notification } from "@/shared/types/domain";
export function getNotificationHref(notification: Notification): string {
  if (notification.transactionId) {
    return `/transactions/${notification.transactionId}`;
  }
  if (notification.customerId) {
    return `/customers/${notification.customerId}`;
  }
  if (
    notification.category === "Analytics" ||
    /trend|analytics|week|month|summary|performance|revenue|growth/i.test(
      `${notification.title} ${notification.detail}`,
    )
  ) {
    return "/transactions/analytics";
  }
  return notification.category === "Owed" ? "/customers" : "/transactions";
}


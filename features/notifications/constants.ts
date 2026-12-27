export const notificationFilters = ["All", "Paid", "Owed", "Analytics"] as const;

export type NotificationFilter = (typeof notificationFilters)[number];

export const HIGH_DEBT_THRESHOLD_NGN = 50_000;
export const DEFAULT_SALE_DUE_DAYS = 7;

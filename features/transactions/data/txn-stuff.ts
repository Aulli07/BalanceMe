export type TransactionMonth = `${number}-${number}`;

export function getTransactionMonthKey(date: Date): TransactionMonth {
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${date.getUTCFullYear()}-${month}` as TransactionMonth;
}

export function getTransactionMonths(
  transactions: readonly { createdAt: string }[],
  now = new Date(),
): TransactionMonth[] {
  const monthKeys = new Set<TransactionMonth>([getTransactionMonthKey(now)]);

  for (const transaction of transactions) {
    const date = new Date(transaction.createdAt);
    if (!Number.isNaN(date.getTime())) {
      monthKeys.add(getTransactionMonthKey(date));
    }
  }

  return [...monthKeys].sort((first, second) =>
    second.localeCompare(first),
  );
}

export function formatTransactionMonth(month: TransactionMonth): string {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber - 1, 1)).toLocaleDateString(
    "en-NG",
    { month: "long", year: "numeric", timeZone: "UTC" },
  );
}

export const filters = ["All", "Settled", "Owed"] as const;

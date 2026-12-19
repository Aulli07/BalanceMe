export type DashboardCustomerDebtSummary = {
  customer: {
    id: string;
    name: string;
    pinned: boolean;
    phone: string | null;
    avatarUrl: string | null;
  };
  owedAmount: number;
  overdueAmount: number;
  oldestOutstandingAt: string;
  hasOverdueDebt: boolean;
};

export type DashboardDebtSummary = {
  customers: DashboardCustomerDebtSummary[];
  totalOwedAmount: number;
  totalOverdueAmount: number;
};
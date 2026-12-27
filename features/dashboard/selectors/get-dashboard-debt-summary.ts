import { isDebtOverdue } from "@/shared/utils/check-overdue-status";
import { getOutstandingAmount } from "@/shared/selectors/get-outstanding-amount";
import type { DashboardData } from "../services/get-dashboard-data";
import { DashboardCustomerDebtSummary, DashboardDebtSummary } from "../types/dashboard-summary-type";



export function getCustomerDebtSummaries(
  data: DashboardData,
  now = new Date(),
): DashboardCustomerDebtSummary[] {
  const customerById = new Map(data.customers.map((customer) => [customer.id, customer]),);
  const summaries = new Map<string, DashboardCustomerDebtSummary>();

  for (const transaction of data.transactions) {
    const sale = transaction.sale;
    const customer = customerById.get(transaction.customerId);
    if (!sale || !customer) continue;

    const allocatedAmount = transaction.allocatedPayments.reduce(
      (total, allocation) => total + allocation.debtAmountPaid.toNumber(),
      0,
    );
    const outstandingAmount = getOutstandingAmount(
      sale.productPrice.toNumber(),
      sale.amountPaid.toNumber(),
      allocatedAmount,
    );
    if (outstandingAmount === 0) continue;

    const createdAt = transaction.createdAt.toISOString();
    const overdue = isDebtOverdue(
      { dueAt: sale.dueAt.toISOString() },
      now,
    );

    let summary = summaries.get(customer.id);

    if (!summary) {
      summary = {
        customer: {
          id: customer.id,
          name: customer.name,
          pinned: customer.pinned,
          phone: customer.phone,
          avatarUrl: customer.avatarUrl,
        },
        owedAmount: outstandingAmount,
        overdueAmount: overdue ? outstandingAmount : 0,
        oldestOutstandingAt: createdAt,
        hasOverdueDebt: overdue,
      };
      summaries.set(customer.id, summary);
    } else {
      summary.owedAmount += outstandingAmount;
      if (overdue) {
        summary.overdueAmount += outstandingAmount;
        summary.hasOverdueDebt = true;
      }
    }

    if (
      new Date(createdAt).getTime() <
      new Date(summary.oldestOutstandingAt).getTime()
    ) {
      summary.oldestOutstandingAt = createdAt;
    }
  }

  return [...summaries.values()];
}



export function getDashboardDebtSummary(
  data: DashboardData,
  now = new Date(),
): DashboardDebtSummary {
  const customers = getCustomerDebtSummaries(data, now);

  return {
    customers,
    totalOwedAmount: customers.reduce(
      (total, customer) => total + customer.owedAmount,
      0,
    ),
    totalOverdueAmount: customers.reduce(
      (total, customer) => total + customer.overdueAmount,
      0,
    ),
  };
}


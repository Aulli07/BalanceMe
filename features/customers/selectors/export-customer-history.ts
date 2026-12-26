import { formatNaira } from "@/shared/utils/format-naira";
import type { CustomerDetailData } from "../types/types";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugifyFileName(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "customer"
  );
}

/**
 * Generates and downloads a self-contained, print-ready HTML statement
 * containing a customer's profile details, summary stats, and transactions.
 */
export function exportCustomerHistory(
  data: Pick<CustomerDetailData, "customer" | "stats" | "transactions">,
) {
  const { customer, stats, transactions } = data;
  const totalHandled = stats.paidTotalAmount + stats.owesNowAmount;
  const repaidPercent = totalHandled
    ? Math.round((stats.paidTotalAmount / totalHandled) * 100)
    : 100;

  const dateFormatter = new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const exportedAt = dateFormatter.format(new Date());
  const customerSince = dateFormatter.format(new Date(customer.createdAt));

  const transactionRows =
    transactions.length > 0
      ? transactions
          .map(
            (txn) => `
        <tr>
          <td>${escapeHtml(dateFormatter.format(new Date(txn.createdAt)))}</td>
          <td>${escapeHtml(txn.title)}</td>
          <td>${escapeHtml(txn.description)}</td>
          <td class="num">${escapeHtml(formatNaira(txn.amount))}</td>
          <td class="num">${escapeHtml(formatNaira(txn.breakdown.balanceAfter))}</td>
          <td>${escapeHtml(txn.paymentStatus)}</td>
        </tr>`,
          )
          .join("")
      : `
        <tr>
          <td colspan="6" class="empty">No transactions recorded yet.</td>
        </tr>`;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(customer.name)} — Customer Statement | BalanceMe</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #173a2b;
      background: #f6f6ee;
      line-height: 1.5;
    }
    .doc {
      max-width: 820px;
      margin: 0 auto;
      background: #fffef9;
      border: 1px solid #e5e9dc;
      border-radius: 16px;
      padding: 32px;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      border-bottom: 2px solid #123d2b;
      padding-bottom: 18px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .mark {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: #123d2b;
      color: #cbf36a;
      font-weight: 900;
      font-size: 18px;
    }
    h1 { margin: 0; font-size: 20px; }
    .meta { font-size: 12px; color: #758176; text-align: right; }
    h2 {
      margin: 26px 0 10px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #758176;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px;
    }
    .card {
      background: #f3f7ed;
      border: 1px solid #e5e9dc;
      border-radius: 10px;
      padding: 12px 14px;
    }
    .label { font-size: 11px; color: #758176; font-weight: 600; }
    .value { margin-top: 2px; font-size: 14px; font-weight: 700; word-break: break-word; }
    .stat { font-size: 18px; font-weight: 800; color: #123d2b; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
      font-size: 13px;
    }
    th, td {
      padding: 10px 8px;
      border-bottom: 1px solid #e5e9dc;
      text-align: left;
      vertical-align: top;
    }
    th {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #758176;
      background: #f3f7ed;
    }
    .num { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .empty { text-align: center; color: #758176; padding: 24px; }
    footer {
      margin-top: 28px;
      font-size: 11px;
      color: #758176;
      text-align: center;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .doc { border: none; border-radius: 0; padding: 0; }
    }
  </style>
</head>
<body>
  <main class="doc">
    <header>
      <div class="brand">
        <div class="mark">b.</div>
        <div>
          <h1>Customer Statement</h1>
          <div style="font-size:12px;color:#758176;">BalanceMe</div>
        </div>
      </div>
      <div class="meta">
        <div><strong>Generated:</strong> ${escapeHtml(exportedAt)}</div>
        <div><strong>Records:</strong> ${stats.transactionCount}</div>
      </div>
    </header>

    <h2>Customer Profile</h2>
    <section class="grid">
      <div class="card">
        <div class="label">Full name</div>
        <div class="value">${escapeHtml(customer.name)}</div>
      </div>
      <div class="card">
        <div class="label">Phone number</div>
        <div class="value">${escapeHtml(customer.phone ?? "Not provided")}</div>
      </div>
      <div class="card">
        <div class="label">Email address</div>
        <div class="value">${escapeHtml(customer.email ?? "Not provided")}</div>
      </div>
      <div class="card">
        <div class="label">Customer since</div>
        <div class="value">${escapeHtml(customerSince)}${customer.pinned ? " · Pinned" : ""}</div>
      </div>
    </section>

    <h2>Account Summary</h2>
    <section class="grid">
      <div class="card">
        <div class="label">Total paid</div>
        <div class="value stat">${escapeHtml(formatNaira(stats.paidTotalAmount))}</div>
      </div>
      <div class="card">
        <div class="label">Currently owed</div>
        <div class="value stat">${escapeHtml(formatNaira(stats.owesNowAmount))}</div>
      </div>
      <div class="card">
        <div class="label">Transactions</div>
        <div class="value stat">${stats.transactionCount}</div>
      </div>
      <div class="card">
        <div class="label">Repayment rate</div>
        <div class="value stat">${repaidPercent}%</div>
      </div>
    </section>

    <h2>Transaction History</h2>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Description</th>
          <th class="num">Amount</th>
          <th class="num">Balance After</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>${transactionRows}
      </tbody>
    </table>

    <footer>Generated by BalanceMe · ${escapeHtml(exportedAt)}</footer>
  </main>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `balanceme-${slugifyFileName(customer.name)}-statement.html`;
  link.click();
  URL.revokeObjectURL(url);
}


import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AddEntryForm } from "@/features/entries/components/add-entry-form";
import { getAddEntryData } from "@/features/entries/services/get-add-entry-data";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getActiveBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

export default async function AddEntryPage({
  searchParams,
}: {
  searchParams: Promise<{
    mode?: string;
    customerId?: string;
    transactionId?: string;
  }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  const data = await getAddEntryData(session.user.id);
  if (!data) redirect("/onboarding/business");

  const params = await searchParams;
  const mode = params.mode;
  const customerId = params.customerId;
  const transactionId = params.transactionId;
  const { customers, outstandingPurchases } = data;

  let preselectedCustomer = customers.find(
    (customer) => customer.id === customerId,
  );
  let initialEntryType: 0 | 1 | 2 =
    mode === "repayment" ? 1 : mode === "sale" ? 0 : 2;
  let initialProductPrice = "0";
  let initialAmountPaid = "0";
  let initialAmountRepaid = "0";
  let initialDescription = "";
  let initialSelectedPurchases: typeof outstandingPurchases = [];

  if (transactionId) {
    const business = await getActiveBusinessFromDatabase(session.user.id);
    const transaction = business
      ? await prisma.transaction.findFirst({
          where: { id: transactionId, businessId: business.id },
          select: {
            customerId: true,
            type: true,
            amountReceived: true,
            sale: {
              select: {
                description: true,
                productPrice: true,
                amountPaid: true,
              },
            },
            allocations: {
              select: { saleTransactionId: true },
            },
          },
        })
      : null;

    if (transaction) {
      preselectedCustomer = customers.find(
        (customer) => customer.id === transaction.customerId,
      );
      initialEntryType =
        transaction.type === "sale"
          ? 0
          : transaction.type === "repayment"
            ? 1
            : 2;

      if (transaction.sale) {
        initialDescription = transaction.sale.description;
        initialProductPrice = transaction.sale.productPrice.toFixed(2);
        initialAmountPaid = transaction.sale.amountPaid.toFixed(2);
      }
      if (transaction.amountReceived) {
        initialAmountRepaid =
          transaction.type === "sale_repayment" && transaction.sale
            ? Math.max(
                0,
                transaction.amountReceived.toNumber() -
                  transaction.sale.amountPaid.toNumber(),
              ).toFixed(2)
            : transaction.amountReceived.toFixed(2);
      }

      const selectedSaleIds = new Set(
        transaction.allocations.map(
          (allocation) => allocation.saleTransactionId,
        ),
      );
      initialSelectedPurchases = outstandingPurchases.filter((purchase) =>
        selectedSaleIds.has(purchase.id),
      );
    }
  }

  return (
    <AddEntryForm
      key={`${mode ?? "default"}:${customerId ?? ""}`}
      initialCustomer={preselectedCustomer}
      initialEntryType={initialEntryType}
      initialCustomers={customers}
      initialPurchases={outstandingPurchases}
      initialProductPrice={initialProductPrice}
      initialAmountPaid={initialAmountPaid}
      initialAmountRepaid={initialAmountRepaid}
      initialDescription={initialDescription}
      initialSelectedPurchases={initialSelectedPurchases}
      editTransactionId={transactionId}
    />
  );
}

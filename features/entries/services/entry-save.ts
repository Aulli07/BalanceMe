import "server-only";

import { revalidatePath } from "next/cache";

import type { Prisma } from "@/generated/prisma/client";
import { HIGH_DEBT_THRESHOLD_NGN } from "@/features/notifications/constants";
import { createNotification } from "@/features/notifications/services/notification-writes";
import prisma from "@/lib/prisma";
import { formatNaira } from "@/shared/utils/format-naira";
import { getCustomerOutstandingDebt } from "./entry-writes";

export async function saveEntryWithNotification({
  businessId,
  customerId,
  customerName,
  title,
  detail,
  category,
  data,
}: {
  businessId: string;
  customerId: string;
  customerName: string;
  title: string;
  detail: string;
  category: "Paid" | "Owed";
  data: Prisma.TransactionUncheckedCreateInput;
}) {
  await prisma.$transaction(async (transaction) => {
    await transaction.$queryRaw`
      SELECT "id"
      FROM "customer"
      WHERE "id" = ${customerId} AND "businessId" = ${businessId}
      FOR UPDATE
    `;
    const debtBefore = await getCustomerOutstandingDebt(
      transaction,
      businessId,
      customerId,
    );
    const createdTransaction = await transaction.transaction.create({
      data,
      select: { id: true },
    });
    const debtAfter = await getCustomerOutstandingDebt(
      transaction,
      businessId,
      customerId,
    );

    await createNotification(transaction, {
      businessId,
      customerId,
      transactionId: createdTransaction.id,
      title,
      detail,
      category,
      eventKey: `entry:${createdTransaction.id}`,
    });

    if (
      debtBefore < HIGH_DEBT_THRESHOLD_NGN &&
      debtAfter >= HIGH_DEBT_THRESHOLD_NGN
    ) {
      await createNotification(transaction, {
        businessId,
        customerId,
        transactionId: createdTransaction.id,
        title: "Customer balance is high",
        detail: `${customerName} now owes ${formatNaira(debtAfter)}.`,
        category: "Owed",
        eventKey: `high-debt:${createdTransaction.id}`,
      });
    }
  });

  revalidateEntryPages();
  return { error: null };
}

function revalidateEntryPages() {
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  revalidatePath("/customers");
  revalidatePath("/add-entry");
  revalidatePath("/notifications");
}

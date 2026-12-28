"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import prisma from "@/lib/prisma";
import { getNotificationContext } from "@/features/notifications/services/notification-context";
import { getCustomerInBusinessFromDatabase } from "@/shared/selectors/prisma-functions";

const customerIdSchema = z.string().min(1);
const reminderSchema = z
  .object({
    date: z.string().datetime(),
    note: z.string().trim().max(500).optional(),
  })
  .nullable();
const reminderChannelSchema = z.enum(["whatsapp", "sms", "email"]);

function revalidateReminderPages(customerId: string) {
  revalidatePath("/messages");
  revalidatePath("/notifications");
  revalidatePath(`/customers/${customerId}`);
}

// Saving null clears only the seller's reminder fields; it does not delete the customer.
export async function saveCustomerReminderAction(
  customerId: string,
  reminder: unknown,
) {
  const parsedId = customerIdSchema.safeParse(customerId);
  const parsedReminder = reminderSchema.safeParse(reminder);
  if (!parsedId.success || !parsedReminder.success) {
    return { error: "Enter a valid reminder." };
  }

  const { businessId, error } = await getNotificationContext();
  if (error || !businessId) return { error };

  const customer = await getCustomerInBusinessFromDatabase(
    businessId,
    parsedId.data,
  );
  if (!customer) return { error: "Customer not found." };

  const scheduledAt = new Date();
  await prisma.$transaction(async (transaction) => {
    await transaction.customer.update({
      where: { id: customer.id },
      data: parsedReminder.data
        ? {
            reminderDate: new Date(parsedReminder.data.date),
            reminderNote: parsedReminder.data.note || null,
          }
        : { reminderDate: null, reminderNote: null },
    });

    if (parsedReminder.data) {
      const reminderDay = parsedReminder.data.date.slice(0, 10);
      await transaction.notification.createMany({
        data: [{
          businessId,
          customerId: customer.id,
          title: "Customer reminder scheduled",
          detail: `You scheduled a reminder for ${customer.name} on ${reminderDay}.`,
          category: "Owed",
          eventKey: `reminder-scheduled:${customer.id}:${scheduledAt.toISOString()}`,
        }],
        skipDuplicates: true,
      });
    }
  });

  revalidateReminderPages(customer.id);
  return { error: null };
}

// Records the seller's send attempt; opening an external app cannot confirm delivery.
export async function recordCustomerReminderAction(
  customerId: string,
  channel: string,
) {
  const parsedId = customerIdSchema.safeParse(customerId);
  const parsedChannel = reminderChannelSchema.safeParse(channel);
  if (!parsedId.success || !parsedChannel.success) {
    return { error: "Select a valid reminder channel." };
  }

  const { businessId, error } = await getNotificationContext();
  if (error || !businessId) return { error };

  const customer = await getCustomerInBusinessFromDatabase(
    businessId,
    parsedId.data,
  );
  if (!customer) return { error: "Customer not found." };

  const sentAt = new Date();
  await prisma.$transaction(async (transaction) => {
    await transaction.customer.update({
      where: { id: customer.id },
      data: {
        lastRemindedAt: sentAt,
        lastRemindedChannel: parsedChannel.data,
      },
    });
    await transaction.notification.create({
      data: {
        businessId,
        customerId: customer.id,
        title: "Reminder opened",
        detail: `You opened ${parsedChannel.data} to send a payment reminder to ${customer.name}.`,
        category: "Owed",
        eventKey: `reminder-sent:${customer.id}:${sentAt.toISOString()}`,
      },
    });
  });

  revalidateReminderPages(customer.id);
  return { error: null, sentAt: sentAt.toISOString() };
}

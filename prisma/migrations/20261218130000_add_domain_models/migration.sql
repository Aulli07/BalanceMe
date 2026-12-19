CREATE TYPE "transaction_type" AS ENUM ('sale', 'repayment', 'sale_repayment');
CREATE TYPE "notification_category" AS ENUM ('Paid', 'Owed', 'Analytics');
CREATE TYPE "reminder_channel" AS ENUM ('whatsapp', 'sms', 'email');

CREATE TABLE "business" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "phone" TEXT,
    "address" TEXT,
    "currency" TEXT NOT NULL DEFAULT 'NGN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "business_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "customer" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "pinned" BOOLEAN NOT NULL DEFAULT false,
    "phone" TEXT,
    "email" TEXT,
    "avatarUrl" TEXT,
    "reminderDate" TIMESTAMP(3),
    "reminderNote" TEXT,
    "lastRemindedChannel" "reminder_channel",
    "lastRemindedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "customer_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "notification" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "category" "notification_category" NOT NULL,
    "unread" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "transactionId" TEXT,
    "customerId" TEXT,

    CONSTRAINT "notification_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "receipt" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "storageKey" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "receipt_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "transaction" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "type" "transaction_type" NOT NULL,
    "note" TEXT,
    "amountReceived" DECIMAL(12,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "transaction_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "sale_details" (
    "id" TEXT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "productPrice" DECIMAL(12,2) NOT NULL,
    "amountPaid" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "sale_details_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "repayment_allocation" (
    "id" TEXT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "saleTransactionId" TEXT NOT NULL,
    "debtAmountPaid" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "repayment_allocation_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "written_entry_draft" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "productPrice" DECIMAL(12,2) NOT NULL,
    "amountPaid" DECIMAL(12,2) NOT NULL,
    "amountOwed" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "written_entry_draft_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "business_ownerId_idx" ON "business"("ownerId");
CREATE INDEX "customer_businessId_idx" ON "customer"("businessId");
CREATE INDEX "notification_businessId_createdAt_idx" ON "notification"("businessId", "createdAt");
CREATE INDEX "notification_transactionId_idx" ON "notification"("transactionId");
CREATE INDEX "notification_customerId_idx" ON "notification"("customerId");
CREATE UNIQUE INDEX "receipt_transactionId_key" ON "receipt"("transactionId");
CREATE INDEX "receipt_businessId_idx" ON "receipt"("businessId");
CREATE INDEX "transaction_businessId_createdAt_idx" ON "transaction"("businessId", "createdAt");
CREATE INDEX "transaction_customerId_createdAt_idx" ON "transaction"("customerId", "createdAt");
CREATE INDEX "transaction_type_idx" ON "transaction"("type");
CREATE UNIQUE INDEX "sale_details_transactionId_key" ON "sale_details"("transactionId");
CREATE UNIQUE INDEX "repayment_allocation_transactionId_saleTransactionId_key" ON "repayment_allocation"("transactionId", "saleTransactionId");
CREATE INDEX "repayment_allocation_saleTransactionId_idx" ON "repayment_allocation"("saleTransactionId");
CREATE INDEX "written_entry_draft_businessId_createdAt_idx" ON "written_entry_draft"("businessId", "createdAt");
CREATE INDEX "written_entry_draft_customerId_idx" ON "written_entry_draft"("customerId");

ALTER TABLE "business"
    ADD CONSTRAINT "business_ownerId_fkey"
    FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "customer"
    ADD CONSTRAINT "customer_businessId_fkey"
    FOREIGN KEY ("businessId") REFERENCES "business"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "notification"
    ADD CONSTRAINT "notification_businessId_fkey"
    FOREIGN KEY ("businessId") REFERENCES "business"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "notification_transactionId_fkey"
    FOREIGN KEY ("transactionId") REFERENCES "transaction"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    ADD CONSTRAINT "notification_customerId_fkey"
    FOREIGN KEY ("customerId") REFERENCES "customer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "receipt"
    ADD CONSTRAINT "receipt_businessId_fkey"
    FOREIGN KEY ("businessId") REFERENCES "business"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "receipt_transactionId_fkey"
    FOREIGN KEY ("transactionId") REFERENCES "transaction"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "transaction"
    ADD CONSTRAINT "transaction_businessId_fkey"
    FOREIGN KEY ("businessId") REFERENCES "business"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "transaction_customerId_fkey"
    FOREIGN KEY ("customerId") REFERENCES "customer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "sale_details"
    ADD CONSTRAINT "sale_details_transactionId_fkey"
    FOREIGN KEY ("transactionId") REFERENCES "transaction"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "repayment_allocation"
    ADD CONSTRAINT "repayment_allocation_transactionId_fkey"
    FOREIGN KEY ("transactionId") REFERENCES "transaction"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "repayment_allocation_saleTransactionId_fkey"
    FOREIGN KEY ("saleTransactionId") REFERENCES "transaction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "written_entry_draft"
    ADD CONSTRAINT "written_entry_draft_businessId_fkey"
    FOREIGN KEY ("businessId") REFERENCES "business"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    ADD CONSTRAINT "written_entry_draft_customerId_fkey"
    FOREIGN KEY ("customerId") REFERENCES "customer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "notification"
ADD COLUMN "eventKey" TEXT;

CREATE UNIQUE INDEX "notification_eventKey_key"
ON "notification"("eventKey");

ALTER TABLE "sale_details"
ADD COLUMN "dueAt" TIMESTAMP(3);

-- Existing sales become due seven days after they were originally recorded.
UPDATE "sale_details" AS sale
SET "dueAt" = sale_transaction."createdAt" + INTERVAL '7 days'
FROM "transaction" AS sale_transaction
WHERE sale_transaction."id" = sale."transactionId";

ALTER TABLE "sale_details"
ALTER COLUMN "dueAt" SET NOT NULL;

CREATE INDEX "sale_details_dueAt_idx"
ON "sale_details"("dueAt");

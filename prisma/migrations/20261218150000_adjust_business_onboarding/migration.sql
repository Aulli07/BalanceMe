ALTER TABLE "user" DROP COLUMN "businessName";

ALTER TABLE "business"
ADD COLUMN "isPrimary" BOOLEAN NOT NULL DEFAULT false;

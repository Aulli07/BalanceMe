/*
  Warnings:

  - A unique constraint covering the columns `[phoneNo]` on the table `user` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "user_phoneNo_key" ON "user"("phoneNo");

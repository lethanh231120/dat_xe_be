/*
  Warnings:

  - A unique constraint covering the columns `[ownerId]` on the table `Businesses` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ownerId` to the `Businesses` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Businesses" ADD COLUMN     "ownerId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Users" ALTER COLUMN "isActive" SET DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "Businesses_ownerId_key" ON "Businesses"("ownerId");

-- AddForeignKey
ALTER TABLE "Businesses" ADD CONSTRAINT "Businesses_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

/*
  Warnings:

  - You are about to drop the column `attributes` on the `Vehicles` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Trips" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Vehicles" DROP COLUMN "attributes",
ADD COLUMN     "additionalService" TEXT[];

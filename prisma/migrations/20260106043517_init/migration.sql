/*
  Warnings:

  - Made the column `vehicleId` on table `Trips` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Trips" DROP CONSTRAINT "Trips_vehicleId_fkey";

-- AlterTable
ALTER TABLE "Trips" ALTER COLUMN "vehicleId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Trips" ADD CONSTRAINT "Trips_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "Vehicles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

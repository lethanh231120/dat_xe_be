-- DropForeignKey
ALTER TABLE "Trips" DROP CONSTRAINT "Trips_vehicleId_fkey";

-- AlterTable
ALTER TABLE "Trips" ALTER COLUMN "vehicleId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Trips" ADD CONSTRAINT "Trips_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "Vehicles"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AlterTable
ALTER TABLE "TripPassengers" ADD COLUMN     "comment" TEXT,
ALTER COLUMN "paidAt" DROP NOT NULL;

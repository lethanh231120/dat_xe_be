/*
  Warnings:

  - Changed the type of `paymentStatus` on the `TripPassengers` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "TripPassengers" DROP COLUMN "paymentStatus",
ADD COLUMN     "paymentStatus" INTEGER NOT NULL;

/*
  Warnings:

  - Added the required column `seatNumber` to the `TripPassengers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalPrice` to the `TripPassengers` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TripPassengers" ADD COLUMN     "seatNumber" INTEGER NOT NULL,
ADD COLUMN     "totalPrice" DECIMAL(10,2) NOT NULL;

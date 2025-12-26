/*
  Warnings:

  - You are about to drop the column `communeId` on the `Businesses` table. All the data in the column will be lost.
  - You are about to drop the column `endCommuneId` on the `Trips` table. All the data in the column will be lost.
  - You are about to drop the column `startCommuneId` on the `Trips` table. All the data in the column will be lost.
  - You are about to drop the `Communes` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `wardId` to the `Businesses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endWardId` to the `Trips` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startWardId` to the `Trips` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Businesses" DROP CONSTRAINT "Businesses_communeId_fkey";

-- DropForeignKey
ALTER TABLE "Communes" DROP CONSTRAINT "Communes_provinceId_fkey";

-- DropForeignKey
ALTER TABLE "Trips" DROP CONSTRAINT "Trips_endCommuneId_fkey";

-- DropForeignKey
ALTER TABLE "Trips" DROP CONSTRAINT "Trips_startCommuneId_fkey";

-- AlterTable
ALTER TABLE "Businesses" DROP COLUMN "communeId",
ADD COLUMN     "wardId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Provinces" ADD COLUMN     "codename" TEXT,
ADD COLUMN     "divisionType" TEXT,
ADD COLUMN     "phoneCode" INTEGER;

-- AlterTable
ALTER TABLE "Trips" DROP COLUMN "endCommuneId",
DROP COLUMN "startCommuneId",
ADD COLUMN     "endWardId" INTEGER NOT NULL,
ADD COLUMN     "startWardId" INTEGER NOT NULL,
ADD COLUMN     "wardsCode" INTEGER;

-- DropTable
DROP TABLE "Communes";

-- CreateTable
CREATE TABLE "Wards" (
    "code" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "provinceId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Wards_pkey" PRIMARY KEY ("code")
);

-- AddForeignKey
ALTER TABLE "Wards" ADD CONSTRAINT "Wards_provinceId_fkey" FOREIGN KEY ("provinceId") REFERENCES "Provinces"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Businesses" ADD CONSTRAINT "Businesses_wardId_fkey" FOREIGN KEY ("wardId") REFERENCES "Wards"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trips" ADD CONSTRAINT "Trips_endWardId_fkey" FOREIGN KEY ("endWardId") REFERENCES "Wards"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trips" ADD CONSTRAINT "Trips_startWardId_fkey" FOREIGN KEY ("startWardId") REFERENCES "Wards"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trips" ADD CONSTRAINT "Trips_wardsCode_fkey" FOREIGN KEY ("wardsCode") REFERENCES "Wards"("code") ON DELETE SET NULL ON UPDATE CASCADE;

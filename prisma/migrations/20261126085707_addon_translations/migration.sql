-- Rename instead of drop + add, so the existing add-ons keep their texts
ALTER TABLE "addons" RENAME COLUMN "name" TO "namePl";
ALTER TABLE "addons" RENAME COLUMN "description" TO "descriptionPl";

-- AlterTable
ALTER TABLE "addons" ADD COLUMN     "nameEn" TEXT,
ADD COLUMN     "descriptionEn" TEXT;

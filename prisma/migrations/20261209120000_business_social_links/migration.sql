-- The DJ's social links, shown in the landing footer (they used to be hardcoded in src/config/site.ts)
-- AlterTable
ALTER TABLE "business_details" ADD COLUMN     "facebookUrl" TEXT,
ADD COLUMN     "instagramUrl" TEXT,
ADD COLUMN     "youtubeUrl" TEXT;

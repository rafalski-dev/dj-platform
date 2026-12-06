-- A wedding from an inquiry has no ceremony kind until the client picks one
-- AlterTable
ALTER TABLE "wedding_details" ALTER COLUMN "weddingKind" DROP NOT NULL;

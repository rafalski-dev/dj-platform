-- The add-ons live in the "addons" table now (eventAddons) – the old enum column is unused
-- AlterTable
ALTER TABLE "event" DROP COLUMN "addons";

-- DropEnum
DROP TYPE "Addon";

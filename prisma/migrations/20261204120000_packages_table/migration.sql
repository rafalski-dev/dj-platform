-- CreateTable
CREATE TABLE "packages" (
    "id" TEXT NOT NULL,
    "namePl" TEXT NOT NULL,
    "nameEn" TEXT,
    "descriptionPl" TEXT,
    "descriptionEn" TEXT,
    "featuresPl" TEXT[],
    "featuresEn" TEXT[],
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "packages_pkey" PRIMARY KEY ("id")
);

-- Data: the three packages that were hard-coded (enum + landing texts) become rows,
-- in their old order (createdAt), so existing events keep their package
INSERT INTO "packages" ("id", "namePl", "nameEn", "descriptionPl", "descriptionEn", "featuresPl", "featuresEn", "isFeatured", "createdAt", "updatedAt") VALUES
  ('pkg_classic', 'Classic', 'Classic', 'Dla kameralnych przyjęć, na których liczą się dobra muzyka, swobodna atmosfera i parkiet pełen gości.', 'Intimate events where great music and an easy atmosphere matter most.',
   ARRAY['Profesjonalne nagłośnienie sali', 'Oświetlenie parkietu', 'DJ i pełna oprawa muzyczna', 'Prowadzenie imprezy', 'Panel do planowania przyjęcia']::TEXT[],
   ARRAY['Professional venue sound', 'Dancefloor lighting', 'Dj & full music coverage', 'Hosting the event', 'Online planning panel']::TEXT[],
   false, CURRENT_TIMESTAMP + interval '0 second', CURRENT_TIMESTAMP + interval '0 second'),
  ('pkg_premium', 'Premium', 'Premium', 'Kompleksowa oprawa przyjęcia — od pierwszego powitania aż po ostatni utwór na parkiecie.', 'Complete coverage of the event — from the welcome to the last dance.',
   ARRAY['Profesjonalne nagłośnienie sali', 'Oświetlenie parkietu', 'DJ i pełna oprawa muzyczna', 'Prowadzenie imprezy', 'Panel do planowania przyjęcia', 'Oprawa wejścia Pary Młodej', 'Szeroki wachlarz zabaw i atrakcji', 'Efekty dźwiękowe, świetlne i dymne', 'Spersonalizowane życzenia i dedykacje', 'Pełna personalizacja imprezy']::TEXT[],
   ARRAY['Professional venue sound', 'Dancefloor lighting', 'Dj & full music coverage', 'Hosting the event', 'Online planning panel', 'Grand entrance fanfare', 'Wide range of games and entertainment', 'Special sound, lighting and fog effects', 'Custom wishes and dedications', 'Full event personalization']::TEXT[],
   true, CURRENT_TIMESTAMP + interval '1 second', CURRENT_TIMESTAMP + interval '1 second'),
  ('pkg_signature', 'Signature', 'Signature', 'Indywidualna oprawa dopracowana do potrzeb klienta — z muzyką na żywo i scenografią świetlną.', 'A full production perfected in every detail — with live musicians and a light-stage design.',
   ARRAY['Profesjonalne nagłośnienie sali', 'Oświetlenie parkietu', 'DJ i pełna oprawa muzyczna', 'Prowadzenie imprezy', 'Panel do planowania przyjęcia', 'Oprawa wejścia Pary Młodej', 'Szeroki wachlarz zabaw i atrakcji', 'Efekty dźwiękowe, świetlne i dymne', 'Spersonalizowane życzenia i dedykacje', 'Pełna personalizacja imprezy', 'Muzyka oraz śpiew na żywo', 'Napis LED', 'Ciężki dym do pierwszego tańca', 'Obsługa imprezy w wielu językach', 'Dwa sety DJ-skie — różne style']::TEXT[],
   ARRAY['Professional venue sound', 'Dancefloor lighting', 'Dj & full music coverage', 'Hosting the event', 'Online planning panel', 'Grand entrance fanfare', 'Wide range of games and entertainment', 'Special sound, lighting and fog effects', 'Custom wishes and dedications', 'Full event personalization', 'Live music or vocals', 'LED sign or venue mapping', 'Low fog for the first dance', 'Multilingual event support', 'Dual DJ sets — different styles']::TEXT[],
   false, CURRENT_TIMESTAMP + interval '2 second', CURRENT_TIMESTAMP + interval '2 second');

-- AlterTable
ALTER TABLE "event" ADD COLUMN     "packageId" TEXT;

UPDATE "event" SET "packageId" = CASE "package"
  WHEN 'Classic' THEN 'pkg_classic'
  WHEN 'Premium' THEN 'pkg_premium'
  WHEN 'Signature' THEN 'pkg_signature'
END;

ALTER TABLE "event" DROP COLUMN "package";

-- DropEnum
DROP TYPE "Package";

-- AddForeignKey
ALTER TABLE "event" ADD CONSTRAINT "event_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "packages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

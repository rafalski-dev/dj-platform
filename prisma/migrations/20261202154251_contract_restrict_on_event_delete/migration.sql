-- DropForeignKey
ALTER TABLE "contract" DROP CONSTRAINT "contract_eventId_fkey";

-- AddForeignKey
ALTER TABLE "contract" ADD CONSTRAINT "contract_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "event"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

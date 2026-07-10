-- Vendor message id (e.g. Resend email id) for webhook correlation
ALTER TABLE "Delivery" ADD COLUMN "providerMessageId" TEXT;

CREATE UNIQUE INDEX "Delivery_providerMessageId_key" ON "Delivery"("providerMessageId");

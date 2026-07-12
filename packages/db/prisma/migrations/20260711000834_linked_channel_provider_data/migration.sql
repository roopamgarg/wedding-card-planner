-- WhatsApp Cloud API connection data (INV-069)
ALTER TABLE "LinkedChannel" ADD COLUMN "providerData" JSONB;
ALTER TABLE "LinkedChannel" ADD COLUMN "encryptedToken" TEXT;

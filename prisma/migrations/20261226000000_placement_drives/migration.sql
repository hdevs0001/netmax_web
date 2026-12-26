CREATE TABLE "PlacementDrive" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "company" TEXT NOT NULL,
  "location" TEXT NOT NULL DEFAULT '',
  "notes" TEXT NOT NULL DEFAULT '',
  "startAt" TIMESTAMPTZ(3) NOT NULL,
  "endAt" TIMESTAMPTZ(3) NOT NULL,
  "color" TEXT NOT NULL DEFAULT 'pink',
  "cancelled" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PlacementDrive_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "PlacementDrive_startAt_idx" ON "PlacementDrive"("startAt");
CREATE INDEX "PlacementDrive_endAt_idx" ON "PlacementDrive"("endAt");

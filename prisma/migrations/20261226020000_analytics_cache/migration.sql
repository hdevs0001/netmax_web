CREATE TABLE "AnalyticsCache" (
  "id" TEXT NOT NULL,
  "cacheKey" TEXT NOT NULL,
  "payload" JSONB NOT NULL,
  "fetchedAt" TIMESTAMP(3) NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "AnalyticsCache_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "AnalyticsCache_cacheKey_key" ON "AnalyticsCache"("cacheKey");

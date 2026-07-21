import { prisma } from "./db";

const DEFAULT_COLLECTIONS = ["Water", "Ocean", "Autumn Vibes", "Lake", "Italy"];

const globalForDb = globalThis as unknown as {
  dbReady: Promise<void> | undefined;
};

async function bootstrapDatabase() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Collection" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "name" TEXT NOT NULL,
      "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "CollectionImage" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "collectionId" TEXT NOT NULL,
      "unsplashId" TEXT NOT NULL,
      "url" TEXT NOT NULL,
      "thumb" TEXT NOT NULL,
      "width" INTEGER NOT NULL,
      "height" INTEGER NOT NULL,
      "authorName" TEXT NOT NULL,
      "authorUsername" TEXT NOT NULL,
      "authorImage" TEXT,
      "publishedAt" TEXT,
      "downloadLocation" TEXT,
      CONSTRAINT "CollectionImage_collectionId_fkey"
        FOREIGN KEY ("collectionId") REFERENCES "Collection" ("id")
        ON DELETE CASCADE ON UPDATE CASCADE
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE UNIQUE INDEX IF NOT EXISTS "CollectionImage_collectionId_unsplashId_key"
    ON "CollectionImage"("collectionId", "unsplashId");
  `);

  const count = await prisma.collection.count();
  if (count === 0) {
    await prisma.collection.createMany({
      data: DEFAULT_COLLECTIONS.map((name) => ({ name })),
    });
  }
}

export function ensureDatabase() {
  if (!globalForDb.dbReady) {
    globalForDb.dbReady = bootstrapDatabase().catch((error) => {
      globalForDb.dbReady = undefined;
      throw error;
    });
  }
  return globalForDb.dbReady;
}

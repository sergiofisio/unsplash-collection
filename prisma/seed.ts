import "dotenv/config";
import path from "node:path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const filePath = dbUrl.startsWith("file:") ? dbUrl.slice(5) : dbUrl;
const absoluteUrl = path.isAbsolute(filePath)
  ? `file:${filePath}`
  : `file:${path.join(process.cwd(), filePath)}`;

const adapter = new PrismaBetterSqlite3({ url: absoluteUrl });
const prisma = new PrismaClient({ adapter });

const DEFAULT_COLLECTIONS = ["Water", "Ocean", "Autumn Vibes", "Lake", "Italy"];

async function main() {
  const count = await prisma.collection.count();
  if (count > 0) {
    console.log("Collections already seeded, skipping.");
    return;
  }

  await prisma.collection.createMany({
    data: DEFAULT_COLLECTIONS.map((name) => ({ name })),
  });

  console.log(`Seeded ${DEFAULT_COLLECTIONS.length} collections.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

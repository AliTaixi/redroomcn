import { getDb } from "./server/db";
import { newsAgencies } from "./drizzle/schema";
import { sql, isNotNull } from "drizzle-orm";

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const [total] = await db
  .select({ n: sql<number>`count(*)` })
  .from(newsAgencies);

const rows = await db
  .select({ id: newsAgencies.id, name: newsAgencies.name, feeds: newsAgencies.rssFeeds })
  .from(newsAgencies);

const withFeeds = rows.filter(r => Array.isArray(r.feeds) && r.feeds.length > 0);

console.log(`Total agencies : ${total.n}`);
console.log(`With RSS feeds : ${withFeeds.length}\n`);
for (const r of withFeeds) {
  console.log(`[${r.id}] ${r.name}`);
  console.log(`      ${JSON.stringify(r.feeds)}`);
}
process.exit(0);
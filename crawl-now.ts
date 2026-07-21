import { getDb } from "./server/db";
import { newsAgencies } from "./drizzle/schema";
import { crawlAgencyRSS } from "./server/crawler";

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const rows = await db
  .select({
    id: newsAgencies.id,
    name: newsAgencies.name,
    region: newsAgencies.region,
    feeds: newsAgencies.rssFeeds,
  })
  .from(newsAgencies);

const targets = rows.filter(r => Array.isArray(r.feeds) && r.feeds.length > 0);
console.log(`Crawling ${targets.length} agencies...\n`);

let ok = 0, fail = 0, totalFound = 0, totalInserted = 0;

for (const a of targets) {
  const url = (a.feeds as string[])[0];
  try {
    const res = await crawlAgencyRSS(
      a.id,
      url,
      a.region ?? "MENA",
      [],           // topics
      0,            // jobId
      a.name,
    );
    totalFound += res.found;
    totalInserted += res.inserted;
    ok++;
    console.log(`  OK   [${a.id}] ${a.name} → found=${res.found} inserted=${res.inserted}`);
  } catch (err: any) {
    fail++;
    console.log(`  FAIL [${a.id}] ${a.name} → ${String(err?.message).slice(0, 90)}`);
  }
}

console.log(`\nDone. ok=${ok} fail=${fail} found=${totalFound} inserted=${totalInserted}`);
process.exit(0);
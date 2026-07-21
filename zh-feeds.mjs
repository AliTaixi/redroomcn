import fs from "node:fs";
import mysql from "mysql2/promise";

const updates = [
  ["Al Jazeera", "https://www.aljazeera.com/xml/rss/all.xml"],
  ["The Guardian", "https://www.theguardian.com/world/middleeast/rss"],
  ["BBC News", "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml"],
  ["The Jerusalem Post", "https://www.jpost.com/rss/rssfeedsmiddleeastnews.aspx"],
  ["Al-Monitor", "https://www.al-monitor.com/rss.xml"],
  ["Anadolu Agency", "https://www.aa.com.tr/en/rss/default?cat=middle-east"],
  ["Dawn", "https://www.dawn.com/feeds/world"],
  ["The News International", "https://www.thenews.com.pk/rss/1/8"],
];

const conn = await mysql.createConnection(process.env.DATABASE_URL);

for (const [name, url] of updates) {
  const [r] = await conn.execute(
    "UPDATE news_agencies SET rssFeeds = ? WHERE name = ?",
    [JSON.stringify([url]), name]
  );
  console.log(`${r.affectedRows ? "✓" : "✗"} ${name} → ${url}`);
}

await conn.end();
process.exit(0);
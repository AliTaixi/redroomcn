import fs from "node:fs";
const files = [
  "client/src/pages/tabs/LiveTab.tsx",
  "client/src/pages/tabs/FeedTab.tsx",
  "client/src/components/LiveTicker.tsx",
  "client/src/components/CountryIntelPanel.tsx",
  "client/src/pages/tabs/SourcesTab.tsx",
  "client/src/pages/tabs/FacilitiesTab.tsx",
];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const lines = fs.readFileSync(f, "utf8").split("\n");
  let open = false, bad = false;
  for (let i = 0; i < Math.min(lines.length, 130); i++) {
    const t = lines[i].trim();
    if (open && t.startsWith("import ")) { console.log(`${f}:${i + 1} 错位: ${t.slice(0, 60)}`); bad = true; }
    if (t.startsWith("import ") && !t.includes(" from ")) open = true;
    if (t.includes(" from ")) open = false;
  }
  if (!bad) console.log(`${f} OK`);
}
import fs from "node:fs";

const jobs = [
  {
    path: "client/src/pages/tabs/FeedTab.tsx",
    imp: '@/lib/countryZh',
    map: [
      ["{article.country}", "{countryZh(article.country)}"],
      ["{article.country} · ", "{countryZh(article.country)} · "],
    ],
  },
  {
    path: "client/src/pages/tabs/LiveTab.tsx",
    imp: '@/lib/countryZh',
    map: [
      ["{article.country}", "{countryZh(article.country)}"],
      ["{item.country}", "{countryZh(item.country)}"],
      ["{selectedFacility.country}", "{countryZh(selectedFacility.country)}"],
      ["{a.country}", "{countryZh(a.country)}"],
    ],
  },
  {
    path: "client/src/components/CountryIntelPanel.tsx",
    imp: '@/lib/countryZh',
    map: [
      ["{a.country}", "{countryZh(a.country)}"],
      ["{article.country}", "{countryZh(article.country)}"],
    ],
  },
  {
    path: "client/src/components/LiveTicker.tsx",
    imp: '@/lib/countryZh',
    map: [
      ["${a.country}", "${countryZh(a.country)}"],
    ],
  },
];

for (const { path, imp, map } of jobs) {
  if (!fs.existsSync(path)) { console.log("跳过", path); continue; }
  let c = fs.readFileSync(path, "utf8");
  fs.writeFileSync(path + ".bakc", c, "utf8");

  let hit = 0;
  for (const [from, to] of map) {
    const n = c.split(from).length - 1;
    if (n) { c = c.split(from).join(to); hit += n; }
  }

  if (hit && !c.includes("countryZh") === false && !c.includes(`from "${imp}"`)) {
    const lines = c.split("\n");
    const last = lines.reduce((acc, l, i) => (l.startsWith("import ") ? i : acc), -1);
    if (last >= 0) {
      const eol = lines[last].endsWith("\r") ? "\r" : "";
      lines.splice(last + 1, 0, `import { countryZh } from "${imp}";${eol}`);
      c = lines.join("\n");
    }
  }

  fs.writeFileSync(path, c, "utf8");
  console.log(`${path.split("/").pop()} → ${hit} 处`);
}
import fs from "node:fs";
const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");
c.split("\n").forEach((l, i) => {
  if (l.includes("Mission objec")) console.log(i + 1, JSON.stringify(l.trim().slice(0, 160)));
});
import fs from "node:fs";
const p = "rebuild.ps1";
let c = fs.readFileSync(p, "utf8");
const line = "docker compose cp client/src/pages/tabs/CompareTab.tsx app:/app/client/src/pages/tabs/CompareTab.tsx";
if (c.includes("CompareTab.tsx")) {
  console.log("已存在");
} else {
  const anchor = "docker compose cp client/src/pages/tabs/NarrativesTab.tsx app:/app/client/src/pages/tabs/NarrativesTab.tsx";
  c = c.replace(anchor, anchor + "\n" + line);
  fs.writeFileSync(p, c, "utf8");
  console.log("已加入 CompareTab");
}
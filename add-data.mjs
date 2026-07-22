import fs from "node:fs";
const p = "rebuild.ps1";
let c = fs.readFileSync(p, "utf8");
const line = "docker compose cp client/src/pages/tabs/DataTab.tsx app:/app/client/src/pages/tabs/DataTab.tsx";
if (c.includes("DataTab.tsx")) {
  console.log("已存在，跳过");
} else {
  const anchor = "docker compose cp client/src/pages/tabs/ExploreTab.tsx app:/app/client/src/pages/tabs/ExploreTab.tsx";
  c = c.replace(anchor, anchor + "\n" + line);
  fs.writeFileSync(p, c, "utf8");
  console.log("已加入 rebuild.ps1");
}
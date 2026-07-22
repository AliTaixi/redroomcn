import fs from "node:fs";
const p = "rebuild.ps1";
let c = fs.readFileSync(p, "utf8");
const anchor = "docker compose cp client/src/pages/tabs/DataTab.tsx app:/app/client/src/pages/tabs/DataTab.tsx";
const add = [
  "docker compose cp client/src/pages/tabs/VerifyTab.tsx app:/app/client/src/pages/tabs/VerifyTab.tsx",
  "docker compose cp client/src/pages/tabs/NarrativesTab.tsx app:/app/client/src/pages/tabs/NarrativesTab.tsx",
].filter(l => !c.includes(l.split(" ")[4]));

if (!add.length) { console.log("已存在，跳过"); }
else if (!c.includes(anchor)) { console.log("未找到锚点，请手工添加"); }
else {
  c = c.replace(anchor, anchor + "\n" + add.join("\n"));
  fs.writeFileSync(p, c, "utf8");
  console.log("已加入", add.length, "行");
}
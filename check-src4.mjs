import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
console.log("信源等级:", c.includes("信源等级"));
console.log("立场平衡:", c.includes("立场平衡"));
console.log("登记信源:", c.includes("登记信源"));
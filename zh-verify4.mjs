import fs from "node:fs";

const path = "client/src/pages/tabs/VerifyTab.tsx";
let c = fs.readFileSync(path, "utf8");

const from = "<Search size={9}/> Step 1 — Select an Article";
const to = "<Search size={9}/> 第一步 — 选择文章";

const n = c.split(from).length - 1;
if (n) {
  c = c.split(from).join(to);
  fs.writeFileSync(path, c, "utf8");
  console.log("替换", n, "处");
} else {
  console.log("未匹配");
}
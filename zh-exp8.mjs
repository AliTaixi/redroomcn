import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");

const from = '<span className="text-[8.5px] font-mono capitalize flex-1 text-muted-foreground/80 group-hover:text-foreground/70 transition-colors">{label}</span>';
const to = '<span className="text-[8.5px] font-mono flex-1 text-muted-foreground/80 group-hover:text-foreground/70 transition-colors">{linkZh(label)}</span>';

const n = c.split(from).length - 1;
if (n) {
  c = c.split(from).join(to);
  fs.writeFileSync(path, c, "utf8");
  console.log("替换", n, "处");
} else {
  console.log("未匹配");
}
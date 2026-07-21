import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/RSS<|articles<|RSS`|articles`|ARTICLES|language ?\|\||\.language/.test(l)) {
    console.log(i + 1, l.trim().slice(0, 110));
  }
});
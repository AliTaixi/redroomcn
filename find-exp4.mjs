import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/ORGANIZE|LOAD MORE|'NET'|"NET"|>NET<|TREE|Authored|Covers|Mentioned In|Referenced In|linkTypeLabel|LINK_LABEL/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 110)));
  }
});
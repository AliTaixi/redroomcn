import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  const t = l.trim();
  if (/^(RUN|ORGANIZE|CLUSTER|ARTICLES|NET|TREE|3D|SAVE|Load|Save|LOAD MORE ARTICLES)/.test(t) ||
      /Authored|Covers|Mentioned In|Referenced In|CLUSTERS|articles loaded|Single-click/.test(t)) {
    console.log(i + 1, JSON.stringify(l.slice(0, 120)));
  }
});
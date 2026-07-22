import fs from "node:fs";
const files = [
  "client/src/pages/tabs/VerifyTab.tsx",
  "client/src/pages/IntelPlatform.tsx",
];
for (const f of files) {
  const c = fs.readFileSync(f, "utf8");
  c.split("\n").forEach((l, i) => {
    if (/STEP 1|SELECT AN ARTICLE|"VERIFY"|'VERIFY'|"NARRATIVES"|'NARRATIVES'|"FIMI"|'FIMI'/.test(l)) {
      console.log(`${f.split("/").pop()}:${i + 1}`, JSON.stringify(l.trim().slice(0, 110)));
    }
  });
}
import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/VerifyTab.tsx", "utf8");
const pat = /VERIFY|NARRATIVES|FIMI|Wizard|History|STEP 1|Type at least|Then select|originating news agency|entered the platform|Automated analysis|LLM-powered entity|is persisted|surfaces in the platform/;
c.split("\n").forEach((l, i) => {
  if (pat.test(l) && !/^\s*(import|\/\/)/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 115)));
  }
});
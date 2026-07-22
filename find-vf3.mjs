import fs from "node:fs";
import path from "node:path";

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p, out);
    else if (/\.tsx?$/.test(f.name)) out.push(p);
  }
  return out;
}

const pat = /SELECT AN ARTICLE|STEP 1|NARRATIVES|FIMI/;
for (const f of walk("client/src")) {
  const c = fs.readFileSync(f, "utf8");
  c.split("\n").forEach((l, i) => {
    if (pat.test(l) && !/^\s*(import|\/\/)/.test(l)) {
      console.log(`${f.replace(/\\/g, "/")}:${i + 1}`, JSON.stringify(l.trim().slice(0, 100)));
    }
  });
}
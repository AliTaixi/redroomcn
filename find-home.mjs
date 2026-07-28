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

for (const f of walk("client/src")) {
  const c = fs.readFileSync(f, "utf8");
  if (c.includes("SIGNAL INTERCEPTS") || c.includes("LIVE INTEL FEED") || c.includes("SELECT A REGION") || c.includes("SATELLITE NETWORK")) {
    console.log(f.replace(/\\/g, "/"), "—", c.split("\n").length, "行");
  }
}
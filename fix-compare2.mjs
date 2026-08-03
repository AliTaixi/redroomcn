import fs from "node:fs";
const p = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(p, "utf8");
fs.writeFileSync(p + ".bak2", c, "utf8");

let cnt = 0;

// 表格 country（第569行那处）：{ag.country} → {COUNTRY_ZH[ag.country] ?? ag.country}
// 注意可能有多个 {ag.country}，用带 td 上下文的精确匹配
const countryOld = `<td style={{ padding: "6px 12px", color: "var(--muted-foreground)" }}>{ag.country}</td>`;
const countryNew = `<td style={{ padding: "6px 12px", color: "var(--muted-foreground)" }}>{COUNTRY_ZH[ag.country] ?? ag.country}</td>`;
if (c.includes(countryOld)) { c = c.split(countryOld).join(countryNew); cnt++; console.log("✓ country 表格行已改"); }
else console.log("✗ country 表格行未匹配");

// 表格 language：{ag.language?.toUpperCase()...} → {zhLang(ag.language)}
const langRe = /\{ag\.language\?\.toUpperCase\(\)[^}]*\}/;
if (langRe.test(c)) { c = c.replace(langRe, "{zhLang(ag.language)}"); cnt++; console.log("✓ language 表格行已改"); }
else console.log("✗ language 表格行未匹配");

fs.writeFileSync(p, c, "utf8");
console.log(`\n共改 ${cnt} 处`);
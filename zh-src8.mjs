import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const from = `const LANG_ZH: Record<string, string> = {
  ar: "阿语", en: "英语", fa: "波斯语", tr: "土耳其语", he: "希伯来语",
  ur: "乌尔都语", ps: "普什图语", ku: "库尔德语", fr: "法语", ru: "俄语",
  zh: "中文", de: "德语", es: "西语",
};`;

const to = `const LANG_ZH: Record<string, string> = {
  ar: "阿语", arabic: "阿语",
  en: "英语", english: "英语",
  fa: "波斯语", persian: "波斯语", farsi: "波斯语",
  tr: "土耳其语", turkish: "土耳其语",
  he: "希伯来语", hebrew: "希伯来语",
  ur: "乌尔都语", urdu: "乌尔都语",
  ps: "普什图语", pashto: "普什图语",
  ku: "库尔德语", kurdish: "库尔德语",
  fr: "法语", french: "法语",
  ru: "俄语", russian: "俄语",
  zh: "中文", chinese: "中文",
  de: "德语", german: "德语",
  es: "西语", spanish: "西语",
};`;

if (c.includes(from)) {
  c = c.replace(from, to);
  fs.writeFileSync(path, c, "utf8");
  console.log("语言映射表已扩充");
} else {
  console.log("未匹配，实际内容：");
  const i = c.indexOf("LANG_ZH");
  console.log(JSON.stringify(c.slice(i - 10, i + 300)));
}
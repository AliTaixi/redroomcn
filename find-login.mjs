import { execSync } from "node:child_process";

// 从容器里读构建产物，找登录相关路由
const cmd = `docker compose exec app sh -c "cat dist/public/assets/index-0aO1wIRg.js"`;
let js = "";
try { js = execSync(cmd, { maxBuffer: 1024 * 1024 * 50 }).toString(); }
catch (e) { console.log("读取失败:", e.message); process.exit(1); }

// 找路由路径（"/xxx" 形式，含 login/auth/admin/sign）
const routes = new Set();
const re = /["'`](\/[a-zA-Z0-9\-\/]*(login|auth|signin|admin|sign-in|account)[a-zA-Z0-9\-\/]*)["'`]/g;
let m;
while ((m = re.exec(js)) !== null) routes.add(m[1]);

console.log("找到的登录/账户相关路由:");
if (routes.size === 0) console.log("  (无 —— 可能登录是弹窗，不是独立页面)");
else [...routes].forEach(r => console.log("  " + r));

// 也找 OAuth 相关线索
const oauth = js.match(/oauth|OAUTH|portal|redirect_uri/gi);
if (oauth) console.log("\nOAuth 线索:", [...new Set(oauth)].slice(0, 5).join(", "));
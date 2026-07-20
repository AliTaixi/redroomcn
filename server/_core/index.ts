import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

import { ENV } from "./env";
import { createContext } from "./context";
import { appRouter } from "../routers";
import { registerAuthRoutes } from "../auth";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  const app = express();

  app.set("trust proxy", true);
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Email/password auth routes (/api/auth/*)
  registerAuthRoutes(app);

  // tRPC — the client posts to /api/trpc (see client/src/main.tsx)
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
      onError({ error, path: procPath }) {
        if (error.code !== "UNAUTHORIZED") {
          console.error(`[trpc] ${procPath ?? "<no-path>"}:`, error.message);
        }
      },
    }),
  );

  app.get("/healthz", (_req, res) => res.json({ ok: true }));

  // Static frontend — dist/public, sibling of this bundle
  const publicDir = path.resolve(__dirname, "public");
  app.use(express.static(publicDir));

  // SPA fallback for client-side routes
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    res.sendFile(path.join(publicDir, "index.html"));
  });

  const port = ENV.port;
  app.listen(port, "0.0.0.0", () => {
    console.log(`[redroom] listening on port ${port}`);
    console.log(`[redroom] serving static files from ${publicDir}`);
  });

  // Optional background crawler — off unless ENABLE_SCHEDULER=true
  if (process.env.ENABLE_SCHEDULER === "true") {
    try {
      const { startMissionScheduler } = await import("../missionScheduler");
      if (typeof startMissionScheduler === "function") {
        await startMissionScheduler();
        console.log("[redroom] mission scheduler started");
      }
    } catch (err) {
      console.error("[redroom] scheduler failed to start:", err);
    }
  }
}

main().catch(err => {
  console.error("[redroom] fatal startup error:", err);
  process.exit(1);
});
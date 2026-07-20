import type { Request } from "express";

/**
 * Session cookie options.
 * On HTTPS we use SameSite=None + Secure (cross-site embedding).
 * On plain HTTP (local dev) browsers reject SameSite=None without Secure,
 * so we fall back to Lax.
 */
export function getSessionCookieOptions(req?: Request) {
  const proto =
    (req?.headers?.["x-forwarded-proto"] as string | undefined) ??
    req?.protocol ??
    "http";
  const isHttps = String(proto).split(",")[0].trim() === "https";

  return {
    httpOnly: true,
    path: "/",
    secure: isHttps,
    sameSite: (isHttps ? "none" : "lax") as "none" | "lax",
  };
}

export default getSessionCookieOptions;
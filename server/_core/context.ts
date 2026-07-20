import type { Request, Response } from "express";
import { parse as parseCookie } from "cookie";
import { eq } from "drizzle-orm";
import { COOKIE_NAME } from "@shared/const";
import { users, type User } from "../../drizzle/schema";
import { getDb } from "../db";
import { sdk } from "./sdk";

/** The user object exposed on ctx — never carries the password hash. */
export type AuthenticatedUser = Omit<User, "passwordHash">;

export type TrpcContext = {
  user: AuthenticatedUser | null;
  req: Request;
  res: Response;
};

async function loadUser(req: Request): Promise<AuthenticatedUser | null> {
  try {
    const header = req.headers?.cookie;
    if (!header) return null;

    const token = parseCookie(header)[COOKIE_NAME];
    if (!token) return null;

    const session = await sdk.verifySessionToken(token);
    if (!session) return null;

    const db = await getDb();
    if (!db) return null;

    const [row] = await db
      .select()
      .from(users)
      .where(eq(users.openId, session.openId))
      .limit(1);
    if (!row) return null;

    const { passwordHash, ...safe } = row;
    return safe as AuthenticatedUser;
  } catch (err) {
    console.error("[context] failed to resolve session:", err);
    return null;
  }
}

export async function createContext(opts: {
  req: Request;
  res: Response;
}): Promise<TrpcContext> {
  return {
    user: await loadUser(opts.req),
    req: opts.req,
    res: opts.res,
  };
}

export default createContext;
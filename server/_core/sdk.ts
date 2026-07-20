import { SignJWT, jwtVerify } from "jose";
import { ENV } from "./env";

function secretKey(): Uint8Array {
  const secret = ENV.jwtSecret;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET is missing or shorter than 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export type SessionTokenOptions = {
  expiresIn?: string | number;
  [key: string]: unknown;
};

export const sdk = {
  /** Sign a session JWT carrying the user's openId. */
  async createSessionToken(
    openId: string,
    options: SessionTokenOptions = {},
  ): Promise<string> {
    const { expiresIn, ...rest } = options;
    return await new SignJWT({ openId, ...rest })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(openId)
      .setIssuedAt()
      .setExpirationTime(expiresIn ?? "365d")
      .sign(secretKey());
  },

  /** Verify a session JWT. Returns null when invalid or expired. */
  async verifySessionToken(
    token: string,
  ): Promise<{ openId: string } | null> {
    try {
      const { payload } = await jwtVerify(token, secretKey());
      const openId = (payload.openId ?? payload.sub) as string | undefined;
      return openId ? { openId } : null;
    } catch {
      return null;
    }
  },
};

export default sdk;
import jwt from "jsonwebtoken";

/**
 * The signing secret must come from the environment. There is deliberately no fallback:
 * a default secret in a public repo lets anyone forge tokens.
 */
function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return secret;
}

/** Initialise the auth module and signal readiness. */
export function start(): void {
  console.log("🔐 Auth module ready");
}

/**
 * Sign a JWT token with the configured secret.
 * @param payload - Claims to encode in the token.
 * @returns Signed JWT string, valid for 7 days.
 */
export function generateToken(payload: object): string {
  return jwt.sign(payload, getSecret(), { expiresIn: "7d" });
}

/**
 * Verify and decode a JWT token.
 * @param token - The JWT string to verify.
 * @returns Decoded payload object, or null if invalid/expired.
 */
export function verifyToken(token: string): object | null {
  try {
    return jwt.verify(token, getSecret()) as object;
  } catch {
    return null;
  }
}

start();

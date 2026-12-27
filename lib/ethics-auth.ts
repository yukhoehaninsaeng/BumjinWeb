import crypto from "crypto";
import fs from "fs";
import path from "path";

const DATA_DIR =
  process.env.NODE_ENV === "production" && process.env.VERCEL
    ? "/tmp"
    : path.join(process.cwd(), "data");

const AUTH_CONFIG_FILE = path.join(DATA_DIR, "ethics-auth.json");
const SECRET =
  process.env.ETHICS_ADMIN_SECRET ??
  process.env.ADMIN_SECRET ??
  "bj-ethics-admin-2024-secret";

export const DEFAULT_ETHICS_PASSWORD =
  process.env.ETHICS_ADMIN_PASSWORD ?? "bumjin-legal2024!";
export const ETHICS_COOKIE_NAME = "bj_ethics_admin";

interface StoredEthicsAuth {
  passwordHash: string;
  salt: string;
  updatedAt: string;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 32).toString("hex");
}

function readStoredAuth(): StoredEthicsAuth | null {
  try {
    if (!fs.existsSync(AUTH_CONFIG_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(AUTH_CONFIG_FILE, "utf-8"));
    if (parsed?.passwordHash && parsed?.salt) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function isCustomEthicsPasswordSet(): boolean {
  return readStoredAuth() !== null;
}

export function verifyEthicsPassword(input: string): boolean {
  const stored = readStoredAuth();
  if (stored) {
    const candidate = hashPassword(input, stored.salt);
    if (candidate.length !== stored.passwordHash.length) return false;
    try {
      return crypto.timingSafeEqual(
        Buffer.from(candidate, "hex"),
        Buffer.from(stored.passwordHash, "hex")
      );
    } catch {
      return false;
    }
  }
  return input === DEFAULT_ETHICS_PASSWORD;
}

export function setEthicsPassword(newPassword: string): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const salt = crypto.randomBytes(16).toString("hex");
  const record: StoredEthicsAuth = {
    salt,
    passwordHash: hashPassword(newPassword, salt),
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(AUTH_CONFIG_FILE, JSON.stringify(record, null, 2), "utf-8");
}

export function createEthicsToken(): string {
  const ts = Date.now().toString();
  const sig = crypto.createHmac("sha256", SECRET).update(ts).digest("hex");
  return `${ts}.${sig}`;
}

export function verifyEthicsToken(token: string): boolean {
  try {
    const dot = token.indexOf(".");
    if (dot === -1) return false;
    const ts = token.slice(0, dot);
    const sig = token.slice(dot + 1);
    const expected = crypto
      .createHmac("sha256", SECRET)
      .update(ts)
      .digest("hex");
    if (sig.length !== expected.length) return false;
    if (
      !crypto.timingSafeEqual(
        Buffer.from(sig, "hex"),
        Buffer.from(expected, "hex")
      )
    )
      return false;
    return Date.now() - parseInt(ts, 10) < 43_200_000; // 12h session
  } catch {
    return false;
  }
}

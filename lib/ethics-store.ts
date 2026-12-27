import crypto from "crypto";
import fs from "fs";
import path from "path";

const DATA_DIR =
  process.env.NODE_ENV === "production" && process.env.VERCEL
    ? "/tmp"
    : path.join(process.cwd(), "data");

const REPORTS_FILE = path.join(DATA_DIR, "ethics-reports.json");
export const ETHICS_UPLOAD_DIR = path.join(DATA_DIR, "ethics-uploads");

const PIN_SECRET = process.env.ADMIN_SECRET ?? "bj-admin-2024-secret-key";

export type EthicsReportStatus =
  | "received"
  | "investigating"
  | "resolved"
  | "closed";

export interface EthicsAttachment {
  originalName: string;
  storedName: string;
  size: number;
  mimeType: string;
}

export interface EthicsReport {
  caseId: string;
  pinHash: string;
  mode: "named" | "anon";
  type: string;
  site: string;
  subject: string;
  detail: string;
  reporterName?: string;
  reporterPhone?: string;
  reporterEmail?: string;
  files: EthicsAttachment[];
  status: EthicsReportStatus;
  adminReply: string;
  internalNote: string;
  emailStatus: "sent" | "pending_config" | "failed";
  emailTo: string;
  emailError?: string;
  submittedAt: string;
  updatedAt: string;
}

export type PublicEthicsLookup = {
  caseId: string;
  mode: "named" | "anon";
  type: string;
  site: string;
  subject: string;
  status: EthicsReportStatus;
  adminReply: string;
  submittedAt: string;
  updatedAt: string;
  fileCount: number;
};

export type AdminEthicsReport = Omit<EthicsReport, "pinHash">;

export function hashPin(caseId: string, pin: string): string {
  return crypto
    .createHmac("sha256", PIN_SECRET)
    .update(`${caseId.toUpperCase()}:${pin.trim()}`)
    .digest("hex");
}

export function verifyPin(report: EthicsReport, pin: string): boolean {
  const expected = hashPin(report.caseId, pin);
  if (expected.length !== report.pinHash.length) return false;
  try {
    return crypto.timingSafeEqual(
      Buffer.from(expected, "hex"),
      Buffer.from(report.pinHash, "hex")
    );
  } catch {
    return false;
  }
}

export function readEthicsReports(): EthicsReport[] {
  try {
    if (!fs.existsSync(REPORTS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(REPORTS_FILE, "utf-8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeEthicsReports(reports: EthicsReport[]): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(REPORTS_FILE, JSON.stringify(reports, null, 2), "utf-8");
}

export function generateCaseId(existing: EthicsReport[]): string {
  const year = new Date().getFullYear();
  for (let i = 0; i < 20; i++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const id = `ETH-${year}-${num}`;
    if (!existing.some((r) => r.caseId === id)) return id;
  }
  return `ETH-${year}-${Date.now().toString().slice(-4)}`;
}

export function saveEthicsAttachment(
  caseId: string,
  file: { name: string; buffer: Buffer; mimeType: string }
): EthicsAttachment {
  const caseDir = path.join(ETHICS_UPLOAD_DIR, caseId);
  if (!fs.existsSync(caseDir)) fs.mkdirSync(caseDir, { recursive: true });

  const safeExt = path
    .extname(file.name)
    .replace(/[^a-zA-Z0-9.]/g, "")
    .slice(0, 10);
  const storedName = `${Date.now()}-${crypto
    .randomBytes(4)
    .toString("hex")}${safeExt}`;
  fs.writeFileSync(path.join(caseDir, storedName), file.buffer);

  return {
    originalName: file.name.slice(0, 180),
    storedName,
    size: file.buffer.length,
    mimeType: file.mimeType || "application/octet-stream",
  };
}

export function deleteEthicsCaseFiles(caseId: string): void {
  const safeId = caseId.replace(/[^A-Z0-9-]/gi, "");
  if (!safeId) return;
  const caseDir = path.join(ETHICS_UPLOAD_DIR, safeId);
  if (fs.existsSync(caseDir)) {
    fs.rmSync(caseDir, { recursive: true, force: true });
  }
}

export function toPublicLookup(r: EthicsReport): PublicEthicsLookup {
  return {
    caseId: r.caseId,
    mode: r.mode,
    type: r.type,
    site: r.site,
    subject: r.subject,
    status: r.status,
    adminReply: r.adminReply,
    submittedAt: r.submittedAt,
    updatedAt: r.updatedAt,
    fileCount: r.files.length,
  };
}

export function toAdminReport(r: EthicsReport): AdminEthicsReport {
  // Strip pinHash before sending to admin UI
  const { pinHash: _ignored, ...rest } = r;
  void _ignored;
  return rest;
}

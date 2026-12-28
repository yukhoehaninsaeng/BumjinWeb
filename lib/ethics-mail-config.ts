import fs from "fs";
import path from "path";

const DATA_DIR =
  process.env.NODE_ENV === "production" && process.env.VERCEL
    ? "/tmp"
    : path.join(process.cwd(), "data");

const MAIL_CONFIG_FILE = path.join(DATA_DIR, "ethics-mail-config.json");

export type MailProvider = "disabled" | "smtp" | "resend";

export interface EthicsMailConfig {
  enabled: boolean;
  provider: MailProvider;
  notifyEmail: string;
  fromEmail: string;
  contactEnabled: boolean;
  contactNotifyEmail: string;
  contactFromEmail: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  resendApiKey: string;
  updatedAt?: string;
}

export interface SafeEthicsMailConfig {
  enabled: boolean;
  provider: MailProvider;
  notifyEmail: string;
  fromEmail: string;
  contactEnabled: boolean;
  contactNotifyEmail: string;
  contactFromEmail: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  hasSmtpPass: boolean;
  hasResendApiKey: boolean;
  updatedAt?: string;
}

function envFallbackConfig(): EthicsMailConfig {
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
  return {
    enabled: hasResend || hasSmtp,
    provider: hasResend ? "resend" : hasSmtp ? "smtp" : "smtp",
    notifyEmail: process.env.ETHICS_NOTIFY_EMAIL || "legal@bumjin.net",
    fromEmail:
      process.env.ETHICS_FROM_EMAIL || "범진 윤리경영사무국 <legal@bumjin.net>",
    contactEnabled: hasResend || hasSmtp,
    contactNotifyEmail:
      process.env.CONTACT_NOTIFY_EMAIL || "odm_sales@bumjin.net",
    contactFromEmail: process.env.CONTACT_FROM_EMAIL || "",
    smtpHost: process.env.SMTP_HOST || "",
    smtpPort: Number(process.env.SMTP_PORT || 587),
    smtpSecure: process.env.SMTP_SECURE === "true",
    smtpUser: process.env.SMTP_USER || "",
    smtpPass: process.env.SMTP_PASS || "",
    resendApiKey: process.env.RESEND_API_KEY || "",
  };
}

export function readEthicsMailConfig(): EthicsMailConfig {
  const fallback = envFallbackConfig();
  try {
    if (!fs.existsSync(MAIL_CONFIG_FILE)) return fallback;
    const saved = JSON.parse(fs.readFileSync(MAIL_CONFIG_FILE, "utf-8"));
    return {
      ...fallback,
      ...saved,
      contactEnabled:
        typeof saved.contactEnabled === "boolean"
          ? saved.contactEnabled
          : typeof saved.enabled === "boolean"
            ? saved.enabled
            : fallback.contactEnabled,
      contactNotifyEmail:
        typeof saved.contactNotifyEmail === "string" &&
        saved.contactNotifyEmail.trim()
          ? saved.contactNotifyEmail.trim()
          : fallback.contactNotifyEmail,
      contactFromEmail:
        typeof saved.contactFromEmail === "string"
          ? saved.contactFromEmail.trim()
          : fallback.contactFromEmail,
      smtpPort: Number(saved.smtpPort || fallback.smtpPort || 587),
    };
  } catch {
    return fallback;
  }
}

export function writeEthicsMailConfig(
  incoming: Partial<EthicsMailConfig>
): EthicsMailConfig {
  const current = readEthicsMailConfig();
  const merged: EthicsMailConfig = {
    enabled:
      typeof incoming.enabled === "boolean" ? incoming.enabled : current.enabled,
    provider:
      incoming.provider === "smtp" ||
      incoming.provider === "resend" ||
      incoming.provider === "disabled"
        ? incoming.provider
        : current.provider,
    notifyEmail:
      typeof incoming.notifyEmail === "string" && incoming.notifyEmail.trim()
        ? incoming.notifyEmail.trim()
        : current.notifyEmail || "legal@bumjin.net",
    fromEmail:
      typeof incoming.fromEmail === "string"
        ? incoming.fromEmail.trim()
        : current.fromEmail,
    contactEnabled:
      typeof incoming.contactEnabled === "boolean"
        ? incoming.contactEnabled
        : current.contactEnabled,
    contactNotifyEmail:
      typeof incoming.contactNotifyEmail === "string" &&
      incoming.contactNotifyEmail.trim()
        ? incoming.contactNotifyEmail.trim()
        : current.contactNotifyEmail || "odm_sales@bumjin.net",
    contactFromEmail:
      typeof incoming.contactFromEmail === "string"
        ? incoming.contactFromEmail.trim()
        : current.contactFromEmail,
    smtpHost:
      typeof incoming.smtpHost === "string"
        ? incoming.smtpHost.trim()
        : current.smtpHost,
    smtpPort:
      incoming.smtpPort !== undefined && !Number.isNaN(Number(incoming.smtpPort))
        ? Number(incoming.smtpPort)
        : current.smtpPort,
    smtpSecure:
      typeof incoming.smtpSecure === "boolean"
        ? incoming.smtpSecure
        : current.smtpSecure,
    smtpUser:
      typeof incoming.smtpUser === "string"
        ? incoming.smtpUser.trim()
        : current.smtpUser,
    // Keep existing secrets if incoming value is empty string
    smtpPass:
      typeof incoming.smtpPass === "string" && incoming.smtpPass.length > 0
        ? incoming.smtpPass
        : current.smtpPass,
    resendApiKey:
      typeof incoming.resendApiKey === "string" &&
      incoming.resendApiKey.length > 0
        ? incoming.resendApiKey
        : current.resendApiKey,
    updatedAt: new Date().toISOString(),
  };

  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(MAIL_CONFIG_FILE, JSON.stringify(merged, null, 2), "utf-8");
  return merged;
}

export function toSafeMailConfig(c: EthicsMailConfig): SafeEthicsMailConfig {
  return {
    enabled: c.enabled,
    provider: c.provider,
    notifyEmail: c.notifyEmail,
    fromEmail: c.fromEmail,
    contactEnabled: c.contactEnabled,
    contactNotifyEmail: c.contactNotifyEmail,
    contactFromEmail: c.contactFromEmail,
    smtpHost: c.smtpHost,
    smtpPort: c.smtpPort,
    smtpSecure: c.smtpSecure,
    smtpUser: c.smtpUser,
    hasSmtpPass: Boolean(c.smtpPass),
    hasResendApiKey: Boolean(c.resendApiKey),
    updatedAt: c.updatedAt,
  };
}

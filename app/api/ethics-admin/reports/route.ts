import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ETHICS_COOKIE_NAME, verifyEthicsToken } from "@/lib/ethics-auth";
import {
  deleteEthicsCaseFiles,
  readEthicsReports,
  toAdminReport,
  writeEthicsReports,
  type EthicsReportStatus,
} from "@/lib/ethics-store";
import { getEmailConfigStatus } from "@/lib/ethics-mailer";

const VALID_STATUSES: EthicsReportStatus[] = [
  "received",
  "investigating",
  "resolved",
  "closed",
];

async function checkEthicsAuth(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ETHICS_COOKIE_NAME)?.value;
  return !!token && verifyEthicsToken(token);
}

export async function GET() {
  if (!(await checkEthicsAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const reports = readEthicsReports().map(toAdminReport);
  return NextResponse.json({
    reports,
    emailConfig: getEmailConfigStatus(),
  });
}

export async function PATCH(req: Request) {
  if (!(await checkEthicsAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const caseId = String(body?.caseId || "").trim();
    if (!caseId) {
      return NextResponse.json({ error: "caseId required" }, { status: 400 });
    }

    const reports = readEthicsReports();
    const idx = reports.findIndex((r) => r.caseId === caseId);
    if (idx === -1) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    const target = reports[idx];
    if (body.status && VALID_STATUSES.includes(body.status)) {
      target.status = body.status;
    }
    if (typeof body.adminReply === "string") {
      target.adminReply = body.adminReply;
    }
    if (typeof body.internalNote === "string") {
      target.internalNote = body.internalNote;
    }
    target.updatedAt = new Date().toISOString();

    reports[idx] = target;
    writeEthicsReports(reports);

    return NextResponse.json({ ok: true, report: toAdminReport(target) });
  } catch {
    return NextResponse.json(
      { error: "업데이트 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!(await checkEthicsAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const caseId = String(searchParams.get("caseId") || "").trim();
  if (!caseId) {
    return NextResponse.json({ error: "caseId required" }, { status: 400 });
  }

  const reports = readEthicsReports();
  const filtered = reports.filter((r) => r.caseId !== caseId);
  if (filtered.length === reports.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  writeEthicsReports(filtered);
  deleteEthicsCaseFiles(caseId);
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import {
  generateCaseId,
  hashPin,
  readEthicsReports,
  saveEthicsAttachment,
  writeEthicsReports,
  type EthicsAttachment,
  type EthicsReport,
} from "@/lib/ethics-store";
import {
  ETHICS_NOTIFY_EMAIL,
  sendEthicsNotificationEmail,
} from "@/lib/ethics-mailer";

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB per file

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const mode = formData.get("mode") === "named" ? "named" : "anon";
    const type = String(formData.get("type") || "").trim();
    const site = String(formData.get("site") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const detail = String(formData.get("detail") || "").trim();
    const pin = String(formData.get("pin") || "").trim();

    if (!type || !site || !subject || !detail || pin.length < 4 || pin.length > 12) {
      return NextResponse.json(
        { error: "필수 항목(유형, 사업장, 제목, 내용, 비밀번호 4~12자)을 확인해 주세요." },
        { status: 400 }
      );
    }

    const reporterName =
      mode === "named" ? String(formData.get("reporterName") || "").trim() : undefined;
    const reporterPhone =
      mode === "named" ? String(formData.get("reporterPhone") || "").trim() : undefined;
    const reporterEmail =
      mode === "named" ? String(formData.get("reporterEmail") || "").trim() : undefined;

    if (mode === "named" && (!reporterName || !reporterEmail)) {
      return NextResponse.json(
        { error: "실명 제보 시 성함과 이메일을 입력해 주세요." },
        { status: 400 }
      );
    }

    const existing = readEthicsReports();
    const caseId = generateCaseId(existing);

    const savedFiles: EthicsAttachment[] = [];
    const uploadedEntries = formData.getAll("files");
    for (const entry of uploadedEntries.slice(0, MAX_FILES)) {
      if (entry instanceof File && entry.size > 0) {
        if (entry.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            { error: `첨부파일 '${entry.name}'의 크기가 10MB를 초과합니다.` },
            { status: 400 }
          );
        }
        const buf = Buffer.from(await entry.arrayBuffer());
        savedFiles.push(
          saveEthicsAttachment(caseId, {
            name: entry.name,
            buffer: buf,
            mimeType: entry.type,
          })
        );
      }
    }

    const nowIso = new Date().toISOString();
    const newReport: EthicsReport = {
      caseId,
      pinHash: hashPin(caseId, pin),
      mode,
      type,
      site,
      subject,
      detail,
      ...(mode === "named"
        ? { reporterName, reporterPhone, reporterEmail }
        : {}),
      files: savedFiles,
      status: "received",
      adminReply: "",
      internalNote: "",
      emailStatus: "pending_config",
      emailTo: ETHICS_NOTIFY_EMAIL,
      submittedAt: nowIso,
      updatedAt: nowIso,
    };

    // Send notification email to legal@bumjin.net
    const delivery = await sendEthicsNotificationEmail(newReport);
    newReport.emailStatus = delivery.status;
    newReport.emailTo = delivery.to;
    if (delivery.error) newReport.emailError = delivery.error;

    existing.unshift(newReport);
    writeEthicsReports(existing);

    return NextResponse.json({
      ok: true,
      caseId: newReport.caseId,
      mode: newReport.mode,
      type: newReport.type,
      site: newReport.site,
      subject: newReport.subject,
      status: newReport.status,
      submittedAt: newReport.submittedAt,
      fileCount: newReport.files.length,
      emailStatus: newReport.emailStatus,
      emailTo: newReport.emailTo,
    });
  } catch (err) {
    console.error("[POST /api/ethics/report]", err);
    return NextResponse.json(
      { error: "제보 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 500 }
    );
  }
}

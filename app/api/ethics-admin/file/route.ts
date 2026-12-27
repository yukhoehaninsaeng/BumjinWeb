import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ETHICS_COOKIE_NAME, verifyEthicsToken } from "@/lib/ethics-auth";
import { ETHICS_UPLOAD_DIR, readEthicsReports } from "@/lib/ethics-store";

export async function GET(req: Request) {
  const store = await cookies();
  const token = store.get(ETHICS_COOKIE_NAME)?.value;
  if (!token || !verifyEthicsToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const caseId = String(searchParams.get("caseId") || "").replace(
    /[^A-Z0-9-]/gi,
    ""
  );
  const storedName = path.basename(String(searchParams.get("file") || ""));

  if (!caseId || !storedName) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const report = readEthicsReports().find((r) => r.caseId === caseId);
  const attachment = report?.files.find((f) => f.storedName === storedName);
  if (!attachment) {
    return NextResponse.json({ error: "Attachment not found" }, { status: 404 });
  }

  const fullPath = path.join(ETHICS_UPLOAD_DIR, caseId, storedName);
  if (!fs.existsSync(fullPath)) {
    return NextResponse.json({ error: "File missing on disk" }, { status: 404 });
  }

  const bytes = fs.readFileSync(fullPath);
  const encodedName = encodeURIComponent(attachment.originalName);
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": attachment.mimeType || "application/octet-stream",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodedName}`,
    },
  });
}

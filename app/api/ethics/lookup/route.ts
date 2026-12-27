import { NextResponse } from "next/server";
import {
  readEthicsReports,
  toPublicLookup,
  verifyPin,
} from "@/lib/ethics-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const caseId = String(body?.caseId || "").trim().toUpperCase();
    const pin = String(body?.pin || "").trim();

    if (!caseId || !pin) {
      return NextResponse.json(
        { error: "접수번호와 비밀번호를 입력해 주세요." },
        { status: 400 }
      );
    }

    const reports = readEthicsReports();
    const found = reports.find((r) => r.caseId.toUpperCase() === caseId);
    if (!found || !verifyPin(found, pin)) {
      return NextResponse.json(
        { error: "일치하는 제보 내역을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, report: toPublicLookup(found) });
  } catch {
    return NextResponse.json(
      { error: "조회 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

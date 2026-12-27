import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken, COOKIE_NAME } from "@/lib/admin-auth";
import {
  readEthicsMailConfig,
  toSafeMailConfig,
  writeEthicsMailConfig,
} from "@/lib/ethics-mail-config";

async function checkWebAdmin(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return !!token && verifyToken(token);
}

export async function GET() {
  if (!(await checkWebAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(toSafeMailConfig(readEthicsMailConfig()));
}

export async function PUT(req: Request) {
  if (!(await checkWebAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const saved = writeEthicsMailConfig(body);
    return NextResponse.json({ ok: true, config: toSafeMailConfig(saved) });
  } catch {
    return NextResponse.json(
      { error: "메일 설정 저장 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ETHICS_COOKIE_NAME,
  setEthicsPassword,
  verifyEthicsPassword,
  verifyEthicsToken,
} from "@/lib/ethics-auth";

export async function PUT(req: Request) {
  const store = await cookies();
  const token = store.get(ETHICS_COOKIE_NAME)?.value;
  if (!token || !verifyEthicsToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const currentPassword = String(body?.currentPassword ?? "");
    const newPassword = String(body?.newPassword ?? "").trim();

    if (!verifyEthicsPassword(currentPassword)) {
      return NextResponse.json(
        { error: "현재 비밀번호가 일치하지 않습니다." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "새 비밀번호는 6자 이상으로 지정해 주세요." },
        { status: 400 }
      );
    }

    setEthicsPassword(newPassword);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "비밀번호 변경 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

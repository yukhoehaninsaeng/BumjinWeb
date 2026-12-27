import { NextResponse } from "next/server";
import {
  createEthicsToken,
  ETHICS_COOKIE_NAME,
  verifyEthicsPassword,
} from "@/lib/ethics-auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const password = String(body?.password ?? "");

    if (!verifyEthicsPassword(password)) {
      return NextResponse.json(
        { error: "윤리경영 관리자 비밀번호가 올바르지 않습니다." },
        { status: 401 }
      );
    }

    const token = createEthicsToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ETHICS_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 43_200, // 12h
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "로그인 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

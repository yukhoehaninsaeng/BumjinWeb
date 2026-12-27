import { NextResponse } from "next/server";
import { ETHICS_COOKIE_NAME } from "@/lib/ethics-auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ETHICS_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return res;
}

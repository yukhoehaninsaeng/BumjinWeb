import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken, COOKIE_NAME } from "@/lib/admin-auth";
import { sendTestContactEmail, sendTestEthicsEmail } from "@/lib/ethics-mailer";

export async function POST(req: Request) {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let target: "ethics" | "contact" = "ethics";
  try {
    const body = await req.json();
    if (body?.target === "contact") target = "contact";
  } catch {
    // Empty body defaults to ethics
  }

  const result =
    target === "contact"
      ? await sendTestContactEmail()
      : await sendTestEthicsEmail();

  if (result.status === "sent") {
    return NextResponse.json({ ok: true, target, result });
  }
  return NextResponse.json(
    { ok: false, target, error: result.error || "메일 발송 실패", result },
    { status: 400 }
  );
}

import { NextResponse } from "next/server";
import { sendContactInquiryEmail } from "@/lib/ethics-mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const firstName = String(body.firstName || "").trim();
    const lastName = String(body.lastName || "").trim();
    const company = String(body.company || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const category = String(body.category || "").trim();
    const brief = String(body.brief || "").trim();
    const ndaAccepted = Boolean(body.ndaAccepted);

    if (!firstName || !lastName || !company || !email || !category || !brief) {
      return NextResponse.json(
        { error: "필수 항목(성명, 회사명, 이메일, 문의부문, 문의 내용)을 모두 입력해 주세요." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "올바른 이메일 주소를 입력해 주세요." },
        { status: 400 }
      );
    }

    if (!ndaAccepted) {
      return NextResponse.json(
        { error: "개인정보 수집 및 NDA 안내에 동의해 주세요." },
        { status: 400 }
      );
    }

    const result = await sendContactInquiryEmail({
      firstName,
      lastName,
      company,
      email,
      phone,
      category,
      brief,
      ndaAccepted,
    });

    if (result.status === "failed") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "문의 메일 발송 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도하거나 odm_sales@bumjin.net으로 직접 연락해 주세요.",
          detail: result.error,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailStatus: result.status,
      emailTo: result.to,
    });
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json(
      { error: "문의 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

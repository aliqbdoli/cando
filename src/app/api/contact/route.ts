// app/api/contact/route.ts
export const runtime = "nodejs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "تمام فیلدها باید پر شوند." },
        { status: 400 }
      );
    }

    console.log("پیام جدید:", { name, email, message });

    return NextResponse.json({
      message: "پیام با موفقیت ارسال شد.",
    });
  } catch (err) {
    console.error("خطا در ارسال پیام:", err);
    return NextResponse.json(
      { message: "خطای سرور. دوباره تلاش کنید." },
      { status: 500 }
    );
  }
}

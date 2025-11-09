// file: app/api/admin/login/route.js
import { NextResponse } from "next/server";

// ✅ فقط برای MVP، رمز مستقیم ذخیره شده
const ADMIN_USERNAME = "ali";
const ADMIN_PASSWORD = "passfatemehali";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "نام کاربری یا رمز عبور اشتباه است" },
        { status: 401 }
      );
    }

    // ایجاد سشن ساده با Cookie
    const response = NextResponse.json({ success: true });
    response.cookies.set("admin_auth", "true", {
      httpOnly: true,
      maxAge: 60 * 60 * 24, // 1 روز
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("خطا در ورود ادمین:", err);
    return NextResponse.json(
      { error: "خطای سرور. دوباره تلاش کنید." },
      { status: 500 }
    );
  }
}

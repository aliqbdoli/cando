// app/api/review/route.js
export const runtime = "nodejs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const body = await req.json();
    const { productId, name, comment, rating } = body;

    // بررسی ساده فیلدها
    if (!productId || !name || !comment || !rating) {
      return new Response(
        JSON.stringify({ message: "تمام فیلدها الزامی هستند" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ثبت نظر
    const review = await prisma.review.create({
      data: {
        productId: Number(productId),
        name,
        comment,
        rating: Number(rating),
        isApproved: true, // مستقیم فعال می‌کنیم
      },
    });

    return new Response(
      JSON.stringify({
        message: "نظر شما با موفقیت ثبت شد.",
        review,
      }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("خطا در ثبت نظر:", err);
    return new Response(
      JSON.stringify({ message: "خطا در ثبت نظر" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

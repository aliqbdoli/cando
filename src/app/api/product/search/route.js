import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q"); // متن جستجو

    if (!q) {
      return new Response(
        JSON.stringify({ error: "Query parameter 'q' is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const products = await prisma.product.findMany({
      where: {
        name: { contains: q, mode: "insensitive" } // جستجو روی نام محصول
      },
      take: 20, // محدود کردن تعداد نتایج
    });

    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

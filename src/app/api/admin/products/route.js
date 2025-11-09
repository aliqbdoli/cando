// src/app/api/admin/products/route.js
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const products = await prisma.product.findMany();
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "خطا در دریافت محصولات" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const data = await req.json();

    // مطمئن شدن از آرایه بودن فیلدها
    const productData = {
      name: data.name || "بدون نام",
      description: data.description || "",
      images: Array.isArray(data.images) ? data.images : [],  // آرایه واقعی
      videos: Array.isArray(data.videos) ? data.videos : [],
      colors: Array.isArray(data.colors) ? data.colors : [],
      originalPrice: parseFloat(data.originalPrice) || 0,
      price: parseFloat(data.price) || 0,
      inStock: data.inStock ?? true,
      size: data.size || "",
      weight: data.weight || "",
      material: data.material || "",
      category: ["all", "chairs", "suitcases"].includes(data.category)
        ? data.category
        : "all",
      features: Array.isArray(data.features) ? data.features : [],
      rating: parseFloat(data.rating) || 5,
    };

    const product = await prisma.product.create({ data: productData });
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "خطا در ایجاد محصول" }, { status: 500 });
  }
}

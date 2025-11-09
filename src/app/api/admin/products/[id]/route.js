import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req, { params }) {
  const product = await prisma.product.findUnique({ where: { id: parseInt(params.id) } });
  return NextResponse.json(product);
}

export async function PATCH(req, { params }) {
  const data = await req.json();
  const updated = await prisma.product.update({
    where: { id: parseInt(params.id) },
    data
  });
  return NextResponse.json(updated);
}

export async function DELETE(req, { params }) {
  await prisma.product.delete({ where: { id: parseInt(params.id) } });
  return NextResponse.json({ success: true });
}

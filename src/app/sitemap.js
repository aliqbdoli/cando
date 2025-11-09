import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function sitemap() {
  const baseUrl = "https://candomart.com"; 

  // صفحات استاتیک
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/products",
  ];

  // صفحات داینامیک (محصولات)
  const products = await prisma.product.findMany({
    select: { id: true, updatedAt: true },
    orderBy: { updatedAt: "desc" },
  });

  // خروجی نهایی
  const dynamicRoutes = products.map((p) => ({
    url: `${baseUrl}/products/${p.id}`,
    lastModified: p.updatedAt,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })),
    ...dynamicRoutes,
  ];
}

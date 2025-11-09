import ProductCard from "../../components/productcard";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// گرفتن محصولات با تبدیل Decimal به number
async function getProducts(slug) {
  let products;

  if (slug === "all") {
    products = await prisma.product.findMany();
  } else {
    products = await prisma.product.findMany({
      where: {
        category: slug,
      },
    });
  }

  // تبدیل Decimal به number برای Client Component
  const plainProducts = products.map((p) => ({
    ...p,
    price: Number(p.price),
    originalPrice: Number(p.originalPrice),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return plainProducts;
}

export default async function ProductsPage({ params }) {
  const { slug } = await params;

  const products = await getProducts(slug);

  return (
    <div className="container mx-auto px-4 py-8 mt-15">
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg mt-10">
          هیچ محصولی در این دسته‌بندی یافت نشد.
        </p>
      )}
    </div>
  );
}

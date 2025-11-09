import ProductCarouselClient from "../../components/productscarousel";
import { PrismaClient } from "@prisma/client";
import { Star } from "lucide-react";
import ReviewFormClient from "../../components/review";

const prisma = new PrismaClient();

function toPersianNumber(num) {
  if (num === null || num === undefined || num === "") return "";
  return Number(num).toLocaleString("fa-IR", { maximumFractionDigits: 0 });
}

async function getProduct(slug) {
  const id = parseInt(slug);
  if (isNaN(id)) return null;

  return prisma.product.findUnique({
    where: { id },
    include: {
      reviews: {
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, comment: true, rating: true, createdAt: true },
      },
    },
  });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getProduct(slug);
  return {
    title: data?.name || "محصول یافت نشد",
    description: data?.description || "مشخصات و جزئیات کامل محصول",
  };
}

const SingleProductPage = async ({ params }) => {
  const { slug } = await params;
  const data = await getProduct(slug);

  if (!data) {
    return (
      <div className="p-10 text-center text-red-500 text-lg">
        ❌ خطا در دریافت اطلاعات محصول.
      </div>
    );
  }

  // ✅ رنگ‌ها
  let colors = [];
  try {
    if (Array.isArray(data.colors)) {
      colors = data.colors.flat().map((c) => c.replace(/["\\]/g, ""));
    } else if (typeof data.colors === "string") {
      colors = JSON.parse(data.colors);
    }
  } catch (e) {
    colors = [];
  }

  const images = Array.isArray(data.images) ? data.images : [];
  const videos = Array.isArray(data.videos) ? data.videos : [];

  const features = Array.isArray(data.features)
    ? data.features.join("، ")
    : data.features || "ندارد";

  const ratingValue = Number(data.rating) || 0;
  const fullStars = Math.floor(ratingValue);
  const hasHalfStar = ratingValue - fullStars >= 0.5;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* بخش بالایی */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* ستون ۱: تصاویر */}
        <div className="order-1 lg:order-1 mt-6">
          
          <ProductCarouselClient images={images} />
        </div>

        {/* ستون ۲: مشخصات + رنگ‌ها */}
        <div className="order-2 lg:order-2 flex flex-col justify-center bg-white/30 backdrop-blur-md rounded p-6">
          <h2 className="text-xl font-semibold mb-4">مشخصات محصول</h2>

          <ul className="space-y-2 text-gray-700 text-base">
            <li className="flex justify-between border-b border-gray-200 py-1">
              <span className="font-semibold">جنس بدنه:</span>
              <span>{data.material || "نامشخص"}</span>
            </li>
            <li className="flex justify-between border-b border-gray-200 py-1">
              <span className="font-semibold">وزن:</span>
              <span>{data.weight || "نامشخص"}</span>
            </li>
            <li className="flex justify-between border-b border-gray-200 py-1">
              <span className="font-semibold">سایز:</span>
              <span>{data.size || "نامشخص"}</span>
            </li>
            <li className="flex justify-between border-b border-gray-200 py-1">
              <span className="font-semibold">ویژگی‌ها:</span>
              <span>{features}</span>
            </li>
          </ul>

          {/* 🎨 رنگ‌بندی */}
          {colors.length > 0 && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2">رنگ‌بندی محصول:</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full border border-gray-300 shadow-sm"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ستون ۳: قیمت و امتیاز */}
        <div className="order-3 lg:order-3 flex flex-col gap-4 bg-white/30 backdrop-blur-md rounded p-6">
          <h1 className="text-2xl font-bold">{data.name}</h1>

          {/* ⭐ امتیاز */}
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(fullStars)].map((_, i) => (
              <Star key={i} size={20} fill="gold" stroke="gold" />
            ))}
            {hasHalfStar && (
              <Star size={20} fill="gold" stroke="gold" className="opacity-70" />
            )}
            <span className="ml-2 text-gray-700 text-sm">
              ({ratingValue.toFixed(1)} از 5)
            </span>
          </div>

          {/* 💰 قیمت */}
          <div className="flex items-center justify-between">
            <span className="text-green-700 font-bold text-lg">
               {toPersianNumber(Math.floor(Number(data.price)))} تومان
            </span>
            {data.originalPrice && (
              <span className="line-through text-gray-500">
                {toPersianNumber(Math.floor(Number(data.originalPrice)))} تومان
              </span>
            )}
          </div>

          <a
            href={`https://wa.me/989123456789?text=سلام، درباره‌ی محصول ${data.name} سوال دارم`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 text-lg bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded transition-all duration-300 text-center"
          >
            سفارش از واتساپ
          </a>
        </div>
      </div>

      {/* توضیحات */}
      <div className="mt-10 bg-white/30 backdrop-blur-md rounded p-6">
        <h2 className="text-2xl mb-4">توضیحات محصول</h2>
        <p className="text-gray-700 text-lg leading-relaxed text-justify">
          {data.description || "توضیحاتی برای این محصول ثبت نشده است."}
        </p>
      </div>
      

      {/* 💬 بخش نظرات */}
      <div className="mt-10 bg-white/30 backdrop-blur-md rounded p-6">
        <h2 className="text-2xl mb-4">نظرات کاربران</h2>

        {data.reviews.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 mb-6">
            {data.reviews.map((r) => (
              <div key={r.id} className="bg-[#f7f7f7] p-4 rounded shadow-sm border">
                <div className="flex justify-between items-center mb-2">
                  <p className=" text-gray-800">{r.name}</p>
                  <span className="text-yellow-500 text-sm">
                    {"⭐".repeat(Math.round(r.rating))}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{r.comment}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(r.createdAt).toLocaleDateString("fa-IR")}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 mb-6">هنوز نظری ثبت نشده است.</p>
        )}

        {/* فرم ثبت نظر */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-2">ثبت نظر جدید</h3>
          <ReviewFormClient productId={data.id} />
        </div>
      </div>

      {/* ویدیوها */}
      {videos.length > 0 && (
        <div className="mt-10 bg-white/30 backdrop-blur-md rounded p-6">
          <h2 className="text-xl font-semibold mb-4">ویدیوهای محصول</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {videos.map((video, i) => (
              <video key={i} controls className="rounded-2xl w-full h-auto">
                <source src={video} type="video/mp4" />
                مرورگر شما از ویدیو پشتیبانی نمی‌کند.
              </video>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProductPage;

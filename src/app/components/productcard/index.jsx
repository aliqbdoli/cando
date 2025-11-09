// components/ProductCard.jsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const hasImages = Array.isArray(product.images) && product.images.length > 0;
  const [mainImage, setMainImage] = useState(hasImages ? product.images[0] : null);

  function toPersianNumber(num) {
    if (num === null || num === undefined || num === "") return "";
    return Number(num).toLocaleString("fa-IR", { maximumFractionDigits: 0 });
  }

  // درصد تخفیف
  const discount =
    product.originalPrice && product.price
      ? Math.ceil(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  // امتیاز محصول (پیش‌فرض 5)
  const rating = product.rating ?? 5;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg overflow-hidden groupb mt-10">
        <div className="relative w-full h-[300px] overflow-hidden">
          {/* 🔹 Badge تخفیف */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-[#ff3b76] text-white text-sm  px-3 py-1 rounded-full shadow-md z-48 flex items-center gap-1">
              <span>{toPersianNumber(discount)}</span>
              <span className="text-[0.8em]">٪</span>
              <span>تخفیف</span>
            </div>
          )}

          {/* 🖼️ تصویر اصلی محصول */}
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-contain scale-150 object-center transition-all duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
              بدون تصویر
            </div>
          )}

          {/* 🎨 رنگ‌ها (پایین سمت راست) */}
          <div className="flex gap-2 absolute bottom-4 right-4 z-50 items-center">
            {product.colors?.map((color, idx) => (
              <span
                key={idx}
                className="w-4 h-4 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* 🖼️ تصاویر کوچک (پایین سمت چپ) */}
          {hasImages && (
            <div className="flex gap-2 absolute bottom-4 left-4 z-50 items-center">
              {product.images.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    setMainImage(img);
                  }}
                  className={`w-8 h-8 rounded-full overflow-hidden border-2 shadow-sm focus:outline-none transition-all duration-150 ${
                    mainImage === img ? "border-pink-500 scale-105" : "border-gray-300"
                  }`}
                  aria-label={`نمایش تصویر ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} تصویر ${i + 1}`}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4">
          {/* نام محصول */}
          <h3 className="text-black text-2xl line-clamp-3 text-right mt-2 mb-1">
            {product.name}
          </h3>

          {/* 💰 قیمت + ⭐ امتیاز */}
          <div className="flex items-center justify-between mb-3 text-xl">
            {/* ⭐ امتیاز محصول */}
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="w-5 h-5 fill-yellow-400" />
              <span className="text-black text-lg">
                {Number(rating).toFixed(1).replace(".", "٫")}
              </span>
            </div>

            {/* 💰 قیمت‌ها */}
            <div className="flex items-center justify-end gap-2">
              {product.originalPrice && (
                <p className="relative inline-block text-gray-400">
                  <span className="relative before:content-[''] before:absolute before:left-0 before:right-0 before:top-[58%] before:h-[2px] before:bg-[#ff5959] before:block">
                    {toPersianNumber(Math.floor(Number(product.originalPrice)))}
                  </span>
                </p>
              )}
              <p className="text-black font-semibold">
                {toPersianNumber(Math.floor(Number(product.price)))}
              </p>
              تومان
            </div>
          </div>

          {/* دکمه جزئیات */}
          <button
            disabled={!product.inStock}
            className={`text-lg border-t-2 border-l-2 border-r-2 border-b-4 w-full py-2 rounded-lg font-bold transition
              ${
                product.inStock
                  ? "bg-[#E1EA89] text-black border-black hover:brightness-90 cursor-pointer"
                  : "bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed"
              }`}
          >
            {product.inStock ? "جزئیات بیشتر" : "ناموجود"}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

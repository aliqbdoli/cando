"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

const ProductCarouselClient = ({ images = [] }) => {
  const [current, setCurrent] = useState(0);
  const [thumbIndex, setThumbIndex] = useState(0);
  const visibleThumbs = 5; // چند تا عکس کوچیک نمایش داده بشه
  const totalThumbs = images.length;

  const prev = () =>
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  const thumbPrev = () => {
    setThumbIndex((i) => Math.max(i - 1, 0));
  };

  const thumbNext = () => {
    setThumbIndex((i) => Math.min(i + 1, totalThumbs - visibleThumbs + 1));
  };

  const select = (index) => setCurrent(index);

  return (
    <div className="flex flex-col items-center w-full">
      {/* عکس بزرگ */}
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-2xl overflow-hidden mb-5 bg-white shadow-md">
        <Image
          key={current}
          src={images[current] || "/placeholder.jpg"}
          alt={`تصویر ${current + 1}`}
          fill
          className="object-contain transition-all duration-500 ease-in-out"
        />

        {/* دکمه قبلی */}
        <button
          onClick={prev}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl backdrop-blur-sm"
          aria-label="قبلی"
        >
          ›

        </button>

        {/* دکمه بعدی */}
        <button
          onClick={next}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl backdrop-blur-sm"
          aria-label="بعدی"
        >
          ‹
        </button>
      </div>

      {/* تصاویر کوچک کاروسل واقعی */}
      <div className="relative flex items-center justify-center w-full max-w-2xl">
        {/* دکمه چپ */}
        {thumbIndex > 0 && (
          <button
            onClick={thumbPrev}
            className="absolute left-0 bg-gray-800 hover:bg-gray-400 hover:text-black text-gray-100 rounded-full w-8 h-8 flex items-center justify-center shadow z-10"
          >
            ›

          </button>
        )}

        {/* ردیف عکس‌های کوچک */}
        <div className="overflow-hidden w-full px-8">
          <div
            className="flex gap-3 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(${thumbIndex * 200}px)`,
            }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => select(i)}
                className={`relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-300 ${i === current
                  ? "border-pink-500  shadow-md"
                  : "border-gray-200 hover:border-gray-400 "
                  }`}
              >
                <Image
                  src={img}
                  alt={`تصویر ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* دکمه راست */}
        {thumbIndex < totalThumbs - visibleThumbs && (
          <button
            onClick={thumbNext}
            className="absolute right-0 bg-gray-800 hover:bg-gray-400 hover:text-black text-gray-100 rounded-full w-8 h-8 flex items-center justify-center shadow z-10"
          >
            ‹
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCarouselClient;

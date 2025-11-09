'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  { mobile: "/images/bm1.avif", desktop: "/images/bd1.avif", alt: " چمدان میکاپ آینه دار کندومارت" },
  { mobile: "/images/bm2.avif", desktop: "/images/bd2.avif", alt: " صندلی و چمدان میکاپ آینه دار کندومارت" },
  { mobile: "/images/bm3.avif", desktop: "/images/bd1.avif", alt: " چمدان میکاپ حرفه ای کندومارت" },
];

export default function BannerSlider() {
  const [current, setCurrent] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleResize = () => setIsDesktop(mq.matches);
    handleResize();
    mq.addEventListener("change", handleResize);
    return () => mq.removeEventListener("change", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % banners.length);

  return (
    <Link href="/categories/all" className="block relative w-full overflow-hidden h-[600px] sm:h-[700px] lg:h-[700px]">
      {/* تصاویر بنر */}
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <Image
            src={isDesktop ? banner.desktop : banner.mobile}
            alt={banner.alt}
            fill
            sizes="(min-width: 1024px) 100vw, 100vw"
            className="sm:object-cover lg:object-contain md:object-cover object-contain"
            priority={index === 0}
          />
        </div>
      ))}

      {/* نقاط پایین سمت چپ */}
      <div className="absolute bottom-5 left-5 flex gap-2 z-20">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.preventDefault();
              setCurrent(idx);
            }}
            className={`w-3 h-3 rounded-full border border-black transition-all duration-300 ${
              idx === current ? "bg-[#363636] scale-125" : "bg-transparent"
            }`}
          />
        ))}
      </div>

      {/* دکمه‌های قبلی و بعدی فقط در موبایل */}
      <div className="absolute bottom-4 right-4 flex gap-3 z-20 ">
        <button
          onClick={(e) => {
            e.preventDefault();
            prevSlide();
          }}
          className="w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md bg-[#363636] border border-white/40 hover:bg-white/50 transition"
        >
          <ChevronRight className="text-white" size={20} />
        </button>
        <button
          onClick={(e) => {
            e.preventDefault();
            nextSlide();
          }}
          className="w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md bg-[#363636] border border-white/40 hover:bg-white/50 transition"
        >
          <ChevronLeft className="text-white" size={20} />
        </button>
      </div>
    </Link>
  );
}

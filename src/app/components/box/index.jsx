"use client";
import Image from "next/image";
import Link from "next/link";


const Box = ({ dataitem }) => {
  return (
    <div className="bg-white rounded border border-gray-300 overflow-hidden  transition-all duration-300 group">
      <Link href={`/products/${dataitem.id}`}>
        {/* عکس */}
        <div className="overflow-hidden rounded">
          <Image
            src={dataitem.image}
            alt={dataitem.title}
            width={150}
            height={180}
            className="object-contain w-full h-[180px] transition-transform duration-300  m-2"
          />
        </div>

        {/* متن و ستاره */}
        <div className="p-2 flex flex-col gap-1">
          <h1 className="text-gray-800 font-semibold text-sm leading-tight line-clamp-1">
            {dataitem.title}
          </h1>

          {/* قیمت و ستاره */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span className="text-gray-700 font-medium text-base sm:text-lg">
              {dataitem.price} تومان
            </span>

            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-[16px] sm:text-[18px] ${
                    i < Math.round(dataitem.rating?.rate || 0)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Box;

import Link from "next/link";
import Image from "next/image";

const categories = [
  { id: 1, name: "چمدان حرفه‌ای میکاپ", slug: "suitcases", image: "/images/makeup_suitcase.avif" },
  { id: 2, name: "صندلی گریم", slug: "chairs", image: "/images/makeup_chair.avif" },
  { id: 3, name: "MadeByMitchell", slug: "mitchellproducts", image: "/images/madebymitchell.avif" },
];

const Category = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* عنوان بخش */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
          دسته‌بندی محصولات
        </h2>
        <p className="text-gray-500 mt-3 text-sm md:text-base">
          انتخابی خاص برای میکاپ‌آرتیست‌هایی که حرفه‌ای می‌درخشند.
        </p>
      </div>

      {/* کارت‌ها */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            aria-label={`مشاهده دسته‌بندی ${cat.name}`}
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="group relative block rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700"
          >
            {/* تصویر */}
            <div className="relative w-full h-[500px] md:h-[520px]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-105"
              />
              {/* گرادینت بسیار ملایم برای عمق */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent"></div>
            </div>

            {/* باکس شیشه‌ای وسط تصویر */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className=" bg-white/10 border border-white/30 shadow-md rounded-3xl min-w-[260px] h-[70px] md:min-w-[300px] md:h-[80px] flex items-center justify-center transition-all duration-500 group-hover:bg-white/10 group-hover:scale-105">
                <h3 className="text-white   text-3xl md:text-2xl font-semibold tracking-wide text-center drop-shadow-sm">
                  {cat.name}
                </h3>
              </div>
            </div>

            {/* افکت نور ظریف در hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-white/5 mix-blend-screen"></div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;

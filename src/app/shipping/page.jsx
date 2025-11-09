import Image from "next/image";
import Link from "next/link";
import { Clock, Rocket, Leaf } from "lucide-react";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// // تابعی برای خواندن محصولات از دیتابیس
// async function getProducts() {
//   return prisma.product.findMany(); // همه محصولات
// }

//   const products = await getProducts(); // <-- محصولات دیتابیس

//    {/* Products Preview */}
//       <section className="max-w-6xl mx-auto px-6 py-12">
//         <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">
//           محصولات موجود
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {products.map((product) => (
//             <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
//               <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
//               <p className="text-gray-700 mb-2">{product.description}</p>
//               <Image alt="test" src={product.imageUrl} width={50} height={50}/>
//               <p className="text-gray-900 font-bold">{product.price.toLocaleString()} تومان</p>
//             </div>
//           ))}
//         </div>
//       </section>

export const metadata = {
  title: "شرایط ارسال و نحوه سفارش | کندومارت",
  description:
    "معرفی روش‌های ارسال سریع، عادی و اقتصادی (تجمیعی) در کندومارت. ثبت سفارش از طریق واتساپ و تحویل بین ۳ تا ۲۰ روز کاری.",
  keywords: [
    "شرایط ارسال",
    "نحوه سفارش",
    "سفارش واتساپ",
    "کندومارت",
    "ارسال سریع",
    "سفارش اقتصادی",
    "خرید محصولات آرایشی اصل",
  ],
};



const ShippingPage = async () => {

  return (
    <div className="font-sans bg-gradient-to-b from-[#fffafc] to-[#fff0f5] text-gray-800">
      
      {/* Hero Section */}
      <section className="text-center py-24 px-4 bg-gradient-to-r from-[#ff758c] to-[#ff7eb3] text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          شرایط ارسال و نحوه سفارش
        </h1>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-white/90 leading-relaxed">
          در حال حاضر، سفارش محصولات از طریق واتساپ انجام می‌شود.  
          کافی‌ست محصول مورد نظر خود را انتخاب کرده و برای مشاوره و ثبت سفارش، از طریق لینک زیر با ما در تماس باشید.
        </p>
      </section>

     

      {/* Shipping Options */}
      <section className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto relative mt-4 z-10">
        {/* Fast Shipping */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
          <div className="flex justify-center mb-4">
            <Rocket className="w-12 h-12 text-[#ff7eb3]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">ارسال سریع</h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            در این روش، سفارش شما در اولویت آماده‌سازی قرار می‌گیرد و ظرف <strong>۳ روز کاری</strong> ارسال می‌شود.  
            گزینه‌ای ایده‌آل برای کسانی که می‌خواهند محصولاتشان را در کوتاه‌ترین زمان ممکن دریافت کنند.  
            هزینه ارسال کمی بالاتر است 🚀
          </p>
        </div>

        {/* Normal Shipping */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
          <div className="flex justify-center mb-4">
            <Clock className="w-12 h-12 text-[#ff758c]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">سفارش عادی</h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            بسته‌ی شما ظرف ۲۴ ساعت پس از ثبت آماده ارسال می‌شود و معمولاً بین <strong>۱۵ تا ۲۰ روز کاری</strong> به دستتان خواهد رسید 💗
          </p>
        </div>

        {/* Economic Shipping */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
          <div className="flex justify-center mb-4">
            <Leaf className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">سفارش اقتصادی (تجمیعی)</h2>
          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            سفارش‌ها به‌صورت <strong>تجمیعی</strong> ارسال می‌شوند، زمان تحویل کمی بیشتر ولی قیمت پایین‌تر است 🌿
          </p>
        </div>
      </section>

      {/* How to Order */}
      <section className="py-20 px-6 max-w-4xl mx-auto bg-white rounded-xl shadow-md mt-4 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">نحوه ثبت سفارش</h2>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
          ثبت سفارش‌ها از طریق واتساپ انجام می‌شود.  
          برای دریافت مشاوره، اطلاع از قیمت و ثبت سفارش، از طریق لینک زیر با ما در تماس باشید.
        </p>

        <Link
          href="https://wa.me/989120742723"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold text-lg shadow-md hover:bg-[#1ebe5d] transition-transform hover:scale-105"
        >
          سفارش از طریق واتساپ
        </Link>
      </section>
    </div>
  );
};

export default ShippingPage;

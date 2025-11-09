import Image from "next/image";
import { Instagram, Phone } from "lucide-react";

const FooterComponent = () => {
  return (
    <footer className="bg-[#E1EA89] text-black px-6 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-6 items-center text-center sm:text-right">

        {/* لوگو */}
        <div className="flex justify-center sm:justify-start">
          <Image
            src="/images/candomart_logo.avif"
            alt="Candomart Logo"
            width={100}
            height={60}
            className="object-contain"
            priority
          />
        </div>

        {/* نام و شعار */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-2xl font-bold">کندومارت</h2>
          <p className="text-sm mt-1">تجربه‌ای متفاوت از خرید</p>
        </div>

        {/* شبکه‌های اجتماعی */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="font-semibold mb-2">ما را در شبکه‌های اجتماعی دنبال کنید</h3>
          <div className="flex gap-4 mt-1">
            <a
              href="https://www.instagram.com/candomart_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="اینستاگرام"
              className="p-2 rounded-full hover:bg-[#dbe47d] transition-colors"
            >
              <Instagram size={28} />
            </a>
            <a
              rel="noopener noreferrer"
              aria-label="واتساپ"
              href="https://wa.me/989120742723?text=سلام%20وقتتون%20بخیر%20می‌خواستم%20در%20مورد%20محصولاتتون%20بپرسم"
              className="hover:text-gray-700 transition-colors p-2"
            >
              <Image
                src="/whatsapp.svg"
                alt="WhatsApp"
                width={28}
                height={28}
                className="hover:opacity-80 transition"
                priority
              />
            </a>
          </div>
        </div>

        {/* تماس با ما */}
        <div className="flex flex-col items-center sm:items-start text-sm">
          <h3 className="font-semibold mb-2">تماس با ما</h3>
          <p className="flex items-center gap-1 mt-1">
            <Phone size={16} /> 0912-0742723
          </p>
          <p className="mt-2 text-xs sm:text-sm">
            &copy; کلیه حقوق مربوط به کندومارت محفوظ است
          </p>
        </div>

        {/* نمادها */}
        <div className="flex justify-center sm:justify-end gap-3">
          <div className="w-[80px] h-[80px] border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center text-xs text-gray-500">
            eNamad
          </div>
          <div className="w-[80px] h-[80px] border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center text-xs text-gray-500">
            Samandehi
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;

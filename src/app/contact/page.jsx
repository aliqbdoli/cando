import { Instagram, Phone, Mail, Users, Award } from "lucide-react";
import Image from "next/image";
import ContactForm from "../components/contactform";

export const metadata = {
  title: "تماس با کندومارت | سوالات و پشتیبانی خرید لوازم میکاپ",
  description: "برای سوالات خرید، پشتیبانی و مشاوره محصولات میکاپ با تیم کندومارت تماس بگیرید. ایمیل، شماره تماس و فرم ارسال پیام در دسترس شماست.",
  keywords: ["تماس با ما", "پشتیبانی کندومارت", "سوالات مشتری", "لوازم میکاپ"],
  alternates: { canonical: "https://candomart.com/contact" },
};

const ContactPage = () => {
  return (
    <div className="font-sans bg-gradient-to-b from-[#fffafc] to-[#fff0f5] text-gray-800">

      {/* Hero Section */}
      <section className="text-center py-28 px-4 bg-gradient-to-r from-[#ff758c] to-[#ff7eb3] text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md">
          با ما در ارتباط باشید
        </h1>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-white/90">
          تیم ما همیشه آماده پاسخگویی به سوالات شما و ارائه مشاوره خرید محصولات آرایشی است. با ما تجربه‌ای مطمئن و جذاب از خرید داشته باشید.
        </p>
      </section>

      {/* Team & Why Choose Us Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <Users size={80} className="text-pink-400 mb-4"/>
          <h2 className="text-2xl font-bold mb-2">تیم کندومارت</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            ما عاشق زیبایی هستیم و هدفمان ساده است: ارائه خاص‌ترین محصولات آرایشی و لوازم جانبی برای شما.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <Award size={80} className="text-pink-400 mb-4"/>
          <h2 className="text-2xl font-bold mb-2">چرا ما را انتخاب کنید؟</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            ما بهترین محصولات آرایشی از برندهای معتبر و خاص را گردآوری کرده‌ایم؛ هر کالا با تضمین اصالت و کیفیت ارائه می‌شود.
          </p>
        </div>
      </section>

      {/* Social & Contact */}
      <section className="py-16 px-4 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-8 text-gray-900">ما را دنبال کنید</h2>
        <div className="flex gap-8 justify-center mb-12">
          <a href="https://www.instagram.com/candomart_" target="_blank" rel="noopener noreferrer" aria-label="اینستاگرام" className="hover:text-[#ff5a8c] transition-colors duration-300">
            <Instagram size={40} />
          </a>
          <a href="https://wa.me/989120742723" target="_blank" rel="noopener noreferrer" aria-label="واتساپ" className="hover:scale-110 transition-transform duration-300">
            <Image src="/whatsapp.svg" alt="WhatsApp" width={40} height={40} />
          </a>
          <a href="mailto:info@candomart.com" className="hover:scale-110 transition-transform duration-300">
            <Mail size={40} />
          </a>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

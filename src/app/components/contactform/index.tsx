"use client";

import { useState, useRef } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    if (!formRef.current) {
      setLoading(false);
      return;
    }

    // گرفتن داده‌ها از فرم
    const formData = new FormData(formRef.current);
    const dataToSend = {
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      message: formData.get("message")?.toString() || "",
      website: formData.get("website")?.toString() || "", // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend),
      });

      // خواندن JSON پاسخ سرور با هندل خطای خالی بودن
      let data;
      try {
        data = await res.json();
      } catch (err) {
        data = { message: "پاسخ سرور معتبر نیست." };
      }

      console.log("سرور پاسخ داد:", res.status, data);

      if (!res.ok) {
        // پیام واقعی سرور را به کاربر نمایش می‌دهیم
        setStatus(data.message || "مشکلی پیش آمد!");
      } else {
        setStatus("پیام شما با موفقیت ارسال شد.");
        formRef.current.reset();
      }
    } catch (err) {
      console.error("خطا در ارسال پیام:", err);
      setStatus("خطای سرور. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto"
      >
        <input
          type="text"
          name="name"
          placeholder="نام شما"
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ff758c]"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="ایمیل شما"
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ff758c]"
          required
        />
        <textarea
          name="message"
          placeholder="پیام شما"
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ff758c] col-span-1 md:col-span-2"
          rows={5}
          required
        />
        {/* Honeypot Field */}
        <input type="text" name="website" className="hidden" autoComplete="off" />
        <button
          type="submit"
          disabled={loading}
          className="bg-[#ff758c] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#ff5a8c] transition-colors col-span-1 md:col-span-2"
        >
          {loading ? "در حال ارسال..." : "ارسال پیام"}
        </button>
      </form>
      {status && <p className="mt-4 text-center text-gray-800">{status}</p>}
    </>
  );
}

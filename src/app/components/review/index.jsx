"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function ReviewFormClient({ productId }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, name, comment, rating }),
      });

      if (res.ok) {
        setMessage("نظر شما با موفقیت ثبت شد!");
        setName("");
        setComment("");
        setRating(0);
        setHoverRating(0);
      } else {
        const err = await res.json();
        setMessage(err.message || "خطا در ثبت نظر");
      }
    } catch (error) {
      setMessage("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-pink-50 rounded-2xl p-6 shadow-xl max-w-lg mx-auto"
    >
      <h3 className="text-xl font-bold text-pink-700 mb-2 text-center">
      برای خرید بهتر لطفا نظر دهید
      </h3>

      <input
        type="text"
        placeholder="نام شما"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="border border-pink-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-gray-400 transition"
      />

      <textarea
        placeholder="نظر شما..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        className="border border-pink-200 rounded-lg p-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-gray-400 transition"
      />

      {/* ⭐ سیستم انتخاب ستاره */}
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={28}
            className="cursor-pointer transition-colors"
            color={
              star <= (hoverRating || rating) ? "#F59E0B" : "#E5E7EB"
            } // زرد برای پر شده، خاکستری برای خالی
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setRating(star)}
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={loading || rating === 0}
        className="bg-pink-600 text-white font-semibold py-3 rounded-lg hover:bg-pink-700 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "در حال ثبت..." : "ارسال نظر"}
      </button>

      {message && (
        <p className="text-center text-gray-700 text-sm mt-2">{message}</p>
      )}
    </form>
  );
}

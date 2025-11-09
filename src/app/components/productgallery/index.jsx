// file: components/ProductGalleryAndReviewClient.jsx
"use client";

import { useState } from "react";
import Image from "next/image";

const ProductGalleryAndReviewClient = ({ images = [], title = "" }) => {
  const [modalImg, setModalImg] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReview = { user: "کاربر جدید", rating, comment: reviewText };
    setReviews((prev) => [newReview, ...prev]);
    setReviewText("");
    setRating(5);
  };

  return (
    <div className="mt-6">
      {/* تصاویر کوچک carousel */}
      <div className="flex gap-3 overflow-x-auto mb-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="w-20 h-20 rounded-lg flex-shrink-0 cursor-pointer relative group"
            onClick={() => setModalImg(img)}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx}`}
              fill
              className="object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-white/20  opacity-0 group-hover:opacity-100 rounded-lg transition-opacity" />
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setModalImg(null)}
        >
          <div
            className="bg-white bg-opacity-90 backdrop-blur-md rounded-2xl max-w-4xl w-full overflow-auto p-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button"
              onClick={() => setModalImg(null)}
              className="absolute top-4 right-4 text-gray-700 hover:text-gray-900 font-bold text-xl"
            >
              ✕
            </button>
            <div className="relative w-full h-96 sm:h-[32rem] rounded-xl overflow-hidden">
              <Image
                src={modalImg}
                alt={title}
                fill
                className="object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductGalleryAndReviewClient;

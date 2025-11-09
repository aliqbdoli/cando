'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    description: "",
    images: [],
    videos: [],
    colors: [],
    originalPrice: "",
    price: "",
    inStock: true,
    size: "",
    weight: "",
    material: "",
    category: "all",
    features: [],
    rating: 5,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value.split(",") }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      ...form,
      videos: form.videos.join(","), // Array → string
      features: form.features.join(","), // Array → string
      images: JSON.stringify(form.images), // Array → JSON string
      colors: JSON.stringify(form.colors), // Array → JSON string
    };

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/admin/products");
    } else {
      console.error(await res.json());
    }
  };

  return (

    <div className="p-6 max-w-xl mx-auto mt-40">
      <h1 className="text-2xl font-bold mb-4">افزودن محصول جدید</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="نام محصول"
          value={form.name}
          onChange={handleChange}
          required
          className="border px-3 py-2 rounded"
        />

        <textarea
          name="description"
          placeholder="توضیحات"
          value={form.description}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="images"
          placeholder="آدرس تصاویر (کاما جدا)"
          value={form.images.join(",")}
          onChange={(e) => handleArrayChange("images", e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="videos"
          placeholder="آدرس ویدیوها (کاما جدا)"
          value={form.videos.join(",")}
          onChange={(e) => handleArrayChange("videos", e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="colors"
          placeholder="رنگ‌ها (hex, کاما جدا)"
          value={form.colors.join(",")}
          onChange={(e) => handleArrayChange("colors", e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="originalPrice"
          placeholder="قیمت اصلی"
          value={form.originalPrice}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="price"
          placeholder="قیمت فروش"
          value={form.price}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        />

        <input
          type="text"
          name="features"
          placeholder="ویژگی‌ها (کاما جدا)"
          value={form.features.join(",")}
          onChange={(e) => handleArrayChange("features", e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        >
          <option value="all">All</option>
          <option value="chairs">Chairs</option>
          <option value="suitcases">Suitcases</option>
        </select>

        <input
          type="number"
          name="rating"
          placeholder="امتیاز"
          value={form.rating}
          onChange={handleChange}
          min={0}
          max={5}
          step={0.1}
          className="border px-3 py-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          ثبت محصول
        </button>
      </form>
    </div>
  );
}

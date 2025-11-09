'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProduct() {
  const [form, setForm] = useState({
    name: "", category: "all", price: 0, originalPrice: 0, inStock: true,
    description: "", images: [], videos: [], colors: [], size: "", weight: "", material: "", features: []
  });
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    router.push("/admin/products");
  }

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">افزودن محصول جدید</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="نام محصول" className="border p-2 rounded-md"/>
        <input name="category" value={form.category} onChange={handleChange} placeholder="دسته بندی (all/chairs/suitcases)" className="border p-2 rounded-md"/>
        <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="قیمت" className="border p-2 rounded-md"/>
        <input name="originalPrice" type="number" value={form.originalPrice} onChange={handleChange} placeholder="قیمت اصلی" className="border p-2 rounded-md"/>
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="توضیحات" className="border p-2 rounded-md"/>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md">ذخیره محصول</button>
      </form>
    </div>
  )
}

'use client'

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/admin/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("آیا مطمئن هستید می‌خواید این محصول حذف شود؟")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setProducts(products.filter(p => p.id !== id));
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">محصولات</h1>
        <Link href="/admin/products/new" className="bg-blue-600 text-white px-4 py-2 rounded-md">افزودن محصول</Link>
      </div>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">نام محصول</th>
            <th className="border p-2">دسته بندی</th>
            <th className="border p-2">قیمت</th>
            <th className="border p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.id}</td>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.category}</td>
              <td className="border p-2">{p.price}</td>
              <td className="border p-2 flex gap-2">
                <Link href={`/admin/products/${p.id}/edit`} className="bg-yellow-500 px-2 py-1 rounded-md text-white">ویرایش</Link>
                <button onClick={() => handleDelete(p.id)} className="bg-red-600 px-2 py-1 rounded-md text-white">حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

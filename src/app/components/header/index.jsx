"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Home, ShoppingBag, Phone, Truck } from "lucide-react";

const HamburgerMenu = () => {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [productsOpenDesktop, setProductsOpenDesktop] = useState(null);

  // هندل جستجو
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchValue.trim().length > 0) {
        try {
          const res = await fetch(`/api/product/search?q=${encodeURIComponent(searchValue)}`);
          const data = await res.json();
          if (Array.isArray(data)) setSearchResults(data);
          else setSearchResults([]);
        } catch (err) {
          console.error("Search error:", err);
          setSearchResults([]);
        }
      } else {
        setSearchResults([]);
      }
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  const menuItems = [
    { name: "خانه", href: "/", icon: <Home className="w-4 h-4 inline mx-2 " /> },
    {
      name: "محصولات",
      href: "/categories/all",
      icon: <ShoppingBag className="w-4 h-4 inline mx-2" />,
      children: [
        { name: "همه محصولات", href: "/categories/all" },
        { name: "صندلی ها", href: "/categories/chairs" },
        { name: "چمدان ها", href: "/categories/suitcases" },
      ],
    },
    { name: "تماس با ما", href: "/contact", icon: <Phone className="w-4 h-4 inline mx-2" /> },
    { name: "سفارش و ارسال ", href: "/shipping", icon: <Truck className="w-4 h-4 inline mx-2" /> },
  ];

  return (
    <nav className="fixed w-full bg-white z-50 shadow-sm">
      {/* دسکتاپ */}
      <div className="hidden md:flex justify-between items-center text-black px-4 py-7 relative">
        {/* منو */}
        <div className="flex items-center gap-6">
          {menuItems.map((item, idx) => (
            <div key={idx} className="relative">
              {!item.children ? (
                <Link
                  href={item.href}
                  className="flex items-center text-2xl font-medium hover:text-[#FF86A3] transition"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() =>
                      setProductsOpenDesktop((prev) => (prev === idx ? null : idx))
                    }
                    className="flex items-center text-2xl font-medium hover:text-[#FF86A3] transition"
                  >
                    {item.icon}
                    {item.name} <ChevronDown className="w-3 h-3 ml-1" />
                  </button>

                  {/* زیرمنو دسکتاپ */}
                  {productsOpenDesktop === idx && (
                    <div
                      className="absolute top-full right-0 bg-white border rounded shadow-md mt-2 z-50 min-w-[200px]"
                      onMouseLeave={() => setProductsOpenDesktop(null)} // ✅ بستن منو با خروج موس
                    >
                      {item.children.map((child, cidx) => (
                        <Link
                          key={cidx}
                          href={child.href}
                          className="block px-4 py-2 text-black hover:bg-gray-100 transition"
                          onClick={() => setProductsOpenDesktop(null)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {/* لوگو */}
        <div className="pl-70">
          <Image src="/images/candomart_logo.avif" alt="logo" width={105} height={60} />
        </div>

        {/* آیکون جستجو */}
        <div className="flex items-center gap-4">
          <svg
            onClick={() => setSearchOpen(!searchOpen)}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
      </div>

      {/* ✅ جعبه جستجو با انیمیشن نرم */}
      <div
        className={`flex justify-center w-full bg-white border-t border-gray-300 shadow-md overflow-hidden transition-all duration-500 ease-in-out ${
          searchOpen ? "max-h-96 opacity-100 py-3" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="w-[450px] max-w-full flex flex-col gap-2 transition-opacity duration-500">
          {/* input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="جستجوی محصول..."
              className="w-full outline-none border rounded text-black px-2 py-1 text-sm"
            />
            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchValue("");
              }}
              className="text-gray-500 hover:text-gray-700 text-lg font-bold"
            >
              ✕
            </button>
          </div>

          {/* نتایج */}
          {searchResults.length > 0 && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-[450px] bg-white border shadow-lg rounded mt-2 max-h-80 overflow-y-auto z-50 transition-all duration-500">
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchValue("");
                  }}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition"
                >
                  <Image
                    src={item.images?.[0] || "/images/placeholder.png"}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="rounded-md object-cover"
                  />
                  <span className="text-sm text-gray-800">{item.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* موبایل */}
      <div className="flex justify-between items-center md:hidden px-4 py-3 text-black relative">
        <button
          onClick={() => setOpen(true)}
          aria-label="منو"
          className="text-2xl focus:outline-none text-black"
        >
          ☰
        </button>

        <Image src="/images/candomart_logo.avif" alt="logo" width={110} height={60} />

        <svg
          onClick={() => setSearchOpen(!searchOpen)}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 cursor-pointer"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </div>

      {/* ✅ منوی همبرگری موبایل */}
      <>
        {/* پس‌زمینه تیره */}
        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ease-in-out ${
            open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setOpen(false)}
        ></div>

        {/* خود منو */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-[#E1EA89] shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
            open ? "translate-x-0" : "translate-x-full"
          } rounded-l-2xl`}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-[#FF86A3] text-3xl focus:outline-none"
          >
            ✕
          </button>
          <div className="flex justify-end p-4">
            <Image src="/images/candomart_logo.avif" alt="logo" width={100} height={60} />
          </div>
          <div className="flex flex-col mt-6">
            {menuItems.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                {!item.children ? (
                  <Link
                    href={item.href}
                    className="px-6 py-3 hover:bg-gray-100 text-lg font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <details className="group">
                    <summary className="px-6 py-3 cursor-pointer hover:bg-gray-100 text-lg font-medium">
                      {item.name}
                    </summary>
                    <div className="flex flex-col pl-6">
                      {item.children.map((child, cidx) => (
                        <Link
                          key={cidx}
                          href={child.href}
                          className="px-6 py-2 hover:bg-gray-100 text-md font-normal"
                          onClick={() => setOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            ))}
          </div>
        </div>
      </>
    </nav>
  );
};

export default HamburgerMenu;

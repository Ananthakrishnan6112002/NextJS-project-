"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import QtyBox from "../../qty-box";
export default function ProductClient({ product, gallery }) {
  const router = useRouter();

  const unitPrice = 39.99; // UI price
  const [qty, setQty] = React.useState(2);
  const [selSize, setSelSize] = React.useState("M");
  const [selColor, setSelColor] = React.useState("#5b0936");

  function addToCart() {
    const line = {
      id: product.id,
      title: product.title,
      brand: product.brand,
      img: product.img,
      color: selColor,
      size: selSize,
      price: unitPrice,
      qty,
    };
    const raw = localStorage.getItem("cart");
    const cart = raw ? JSON.parse(raw) : [];
    const idx = cart.findIndex(
      (x) => x.id === line.id && x.color === line.color && x.size === line.size
    );
    if (idx >= 0) cart[idx].qty += line.qty;
    else cart.push(line);
    localStorage.setItem("cart", JSON.stringify(cart));
    router.push("/cart");
  }

  return (
    <main className="mx-auto max-w-[1200px] px-6 py-6 md:py-8">
      {/* Breadcrumbs */}
      <nav className="mb-4 text-[12px] text-gray-500">
        <span className="hover:underline cursor-pointer">Homepage</span>
        <span className="mx-2">›</span>
        <span className="hover:underline cursor-pointer">Women</span>
        <span className="mx-2">›</span>
        <span className="hover:underline cursor-pointer">Clothes</span>
        <span className="mx-2">›</span>
        <span className="text-gray-700">Zara</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-12">
        {/* LEFT: thumbs + main image */}
        <div className="md:col-span-7">
          <div className="grid grid-cols-[84px_1fr] gap-4">
            <div className="flex md:flex-col gap-4 overflow-auto md:overflow-visible">
              {gallery.map((src, i) => (
                <div key={i} className="relative h-[114px] w-[84px] shrink-0 overflow-hidden rounded-sm bg-gray-100 ring-1 ring-black/10">
                  <Image src={src} alt={`thumb-${i}`} fill className="object-cover" sizes="96px" />
                </div>
              ))}
            </div>

            <div className="relative h-[520px] md:h-[640px] overflow-hidden rounded-sm bg-gray-100 ring-1 ring-black/10">
              <Image src={gallery[0]} alt={product.title} fill priority className="object-cover"
                     sizes="(max-width: 768px) 100vw, 720px" />
            </div>
          </div>
        </div>

        {/* RIGHT: details (unchanged design) */}
        <div className="relative md:col-span-5">
          <button aria-label="Add to wishlist"
            className="absolute right-0 -top-1 grid h-9 w-9 place-items-center rounded-full border border-gray-200 text-gray-500">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 21s-6.5-4.35-9-7.74C1.23 11.17 2.12 8 5.2 8c1.9 0 3.04 1.16 3.8 2.12C9.76 9.16 10.9 8 12.8 8c3.08 0 3.97 3.17 2.2 5.26C18.5 16.65 12 21 12 21z" />
            </svg>
          </button>

          <h1 className="text-[20px] md:text-[22px] font-semibold text-gray-900 tracking-tight">
            SHORT PRINTED DRESS
          </h1>
          <div className="mt-2 text-[18px] text-gray-800">${unitPrice.toFixed(2)}</div>

          {/* Size */}
          <div className="mt-6">
            <div className="text-[13px] text-gray-700 mb-2">Size</div>
            <div className="flex items-center gap-2">
              {["XS", "S", "M", "L", "XL"].map((s) => (
                <button key={s} type="button" onClick={() => setSelSize(s)}
                  className={`h-8 w-10 rounded-md border text-[12px] ${
                    selSize === s ? "border-gray-800 text-gray-900" : "border-gray-200 text-gray-700"
                  }`}>
                  {s}
                </button>
              ))}
            </div>
            <button className="mt-2 text-[11px] text-orange-500">Size guideline</button>
          </div>

          {/* Color */}
          <div className="mt-6">
            <div className="text-[13px] text-gray-700 mb-2">Color</div>
            <div className="flex items-center gap-3">
              {["#5b0936", "#0b6aa7", "#f97316", "#10b981"].map((c) => (
                <button key={c} onClick={() => setSelColor(c)}
                  className="h-3.5 w-3.5 rounded-full ring-2 ring-white shadow-[0_0_0_1px_rgba(0,0,0,.15)]"
                  style={{ backgroundColor: c }} aria-label={c} />
              ))}
            </div>
          </div>

          {/* Shipping */}
          <div className="mt-6">
            <div className="text-[13px] text-gray-700 mb-2">Shipping</div>
            <div className="flex items-center text-[13px] text-gray-700">
              Free Shipping to Victoria territory
              <svg className="ml-1 h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/>
              </svg>
            </div>
            <div className="text-[11px] text-gray-400">Delivery Time: 14–17 days</div>
          </div>

          {/* Quantity + stock */}
          <div className="mt-6 flex items-center gap-4">
            <div>
              <div className="text-[13px] text-gray-700 mb-2">Quantity</div>
              <QtyBox initial={2} stock={50} onChange={setQty} />
            </div>
            <div className="text-[12px] text-gray-500 mt-6 md:mt-0">50 available / 104 sold</div>
          </div>

          {/* Insurance panel */}
          <div className="mt-6 rounded-md border border-gray-200 bg-gray-100/60">
            <div className="px-4 py-3 text-[14px] font-semibold text-gray-800">
              ${(unitPrice * qty).toFixed(2)}
            </div>
            <div className="flex items-start gap-2 border-t border-gray-200 px-4 py-3 text-[11px] text-gray-600">
              <span className="mt-[2px] inline-block h-3 w-3 rounded-[3px] border border-gray-300 bg-white" />
              <span>
                Add shipping insurance for $9
                <span className="text-gray-400"> (declared value only if the package gets lost, stolen or damaged.)</span>
              </span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="h-[46px] rounded-md bg-[#2E6CF5] px-8 text-white text-[13px] font-medium">
              SHOP NOW
            </button>
            <button onClick={addToCart}
              className="h-[46px] rounded-md border border-gray-300 px-6 text-[13px] text-gray-800 inline-flex items-center justify-center gap-2">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6h15l-2 9H7L6 6z" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>
              ADD TO BASKET
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
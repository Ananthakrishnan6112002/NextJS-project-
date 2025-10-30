"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Navbar from "../navbar/page";
import Topbanner from "../topbanner/page";
import Footer from "../footer/page";
import { items } from "../../products";
import Link from "next/link";
import Productdetailstab from "../productdetailstab/page";

/* ========= YOUR DATA (as given) ========= */

/* ========= SMALL HELPERS ========= */
const toPrice = (s) => Number(String(s).replace(/[^0-9.]/g, "")) || 0;

/* Extend your items with mock attributes (model/style/colors/sizes) so filters work.
   This preserves your dataset but enables the UI in the screenshot. */
const EXTENDED = items.map((p, i) => {
  const price = toPrice(p.priceNow);
  const models = ["Short", "Mid-length", "SweatHer", "Party Dresses", "Regular Fit"];
  const styles = ["Casual", "Business casual", "Bohemian", "Minimalist"];
  const brands = ["Uniqlo", "Zara", "Gucci", "Mango", "Ralph Lauren", "Calvin Klein", "Rachel Pally"];
  const colors = ["#ff3b0a", "#f59e0b", "#fcd34d", "#10b981", "#22c55e", "#a855f7", "#fb7185", "#a3a3a3", "#111827"];
  const sizes = ["2XS","XS","S","M","L","XL","2XL","3XL"];

  return {
    ...p,
    price,
    model: models[i % models.length],
    style: styles[i % styles.length],
    brandLabel: p.brand.split(" ")[0],
    color: colors[i % colors.length],
    sizes: [sizes[i % sizes.length], sizes[(i + 3) % sizes.length]],
  };
});

/* Precomputed counts for MODEL (like screenshot) */
const MODEL_ORDER = ["Short", "Mid-length", "SweatHer", "Party Dresses", "Regular Fit"];
const MODEL_COUNTS = MODEL_ORDER.reduce((acc, m) => {
  acc[m] = EXTENDED.filter((x) => x.model === m).length || 0;
  return acc;
}, {});

/* STYLE list (with some preselected like screenshot) */
const STYLE_LIST = ["Casual", "Business casual", "Bohemian", "Minimalist", "Uniqlo", "Zara", "Gucci", "Mango", "Ralph Lauren", "Calvin Klein", "Rachel Pally"];

/* COLOR palette (left→right like screenshot) */
const COLOR_SWATCHES = [
  { name: "Orange", hex: "#ff3b0a" },
  { name: "Amber", hex: "#f59e0b" },
  { name: "Gold", hex: "#fcd34d" },
  { name: "Green", hex: "#10b981" },
  { name: "Mint", hex: "#22c55e" },
  { name: "Violet", hex: "#a855f7" },
  { name: "Pink", hex: "#fb7185" },
  { name: "Gray", hex: "#6b7280" },
  { name: "Black", hex: "#111827" },
  { name: "Silver", hex: "#d1d5db" },
];

/* ========= STAR ICON ========= */
function Stars() {
  return (
    <div className="flex items-center gap-1">
      <Image src="/images/star.svg" width={100} height={100} alt="rating" />
    </div>
  );
}

/* ========= HEART ICON ========= */
function Heart() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s-6.5-4.35-9-7.74C1.23 11.17 2.12 8 5.2 8c1.9 0 3.04 1.16 3.8 2.12C9.76 9.16 10.9 8 12.8 8c3.08 0 3.97 3.17 2.2 5.26C18.5 16.65 12 21 12 21z" />
    </svg>
  );
}

/* ========= PRICE SLIDER (dual) ========= */
function DualSlider({ min = 0, max = 500, value, onChange }) {
  const [v1, v2] = value;
  const low = Math.min(v1, v2);
  const high = Math.max(v1, v2);
  const pct = (n) => ((n - min) * 100) / (max - min);

  return (
    <div className="px-1">
      <div className="relative h-2 rounded-full bg-gray-200">
        <div className="absolute h-2 rounded-full bg-blue-500" style={{ left: `${pct(low)}%`, right: `${100 - pct(high)}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          value={v1}
          onChange={(e) => onChange([Number(e.target.value), v2])}
          className="pointer-events-auto absolute -top-1 h-4 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={v2}
          onChange={(e) => onChange([v1, Number(e.target.value)])}
          className="pointer-events-auto absolute -top-1 h-4 w-full appearance-none bg-transparent"
        />
      </div>
      <style jsx global>{`
        input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; height: 16px; width: 16px; border-radius: 9999px; background: white; border: 2px solid #3b82f6; box-shadow: 0 0 0 2px #fff; }
        input[type="range"]::-moz-range-thumb { height: 16px; width: 16px; border: 2px solid #3b82f6; border-radius: 9999px; background: white; }
      `}</style>
    </div>
  );
}

/* ========= MAIN COMPONENT ========= */
export default function FilteredCatalog() {
  /* Filters state (defaults reflect screenshot) */
  const [brandQuery, setBrandQuery] = useState("");
  const [selectedStyles, setSelectedStyles] = useState(new Set());
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState(new Set(["M", "L"]));
  const [priceRange, setPriceRange] = useState([60, 450]);

  /* Derived filtered list */
  const filtered = useMemo(() => {
    const [minP, maxP] = [Math.min(...priceRange), Math.max(...priceRange)];
    return EXTENDED.filter((p) => {
      if (brandQuery && !p.brand.toLowerCase().includes(brandQuery.toLowerCase())) return false;
      if (selectedStyles.size) {
        const ok =
          selectedStyles.has(p.style) ||
          selectedStyles.has(p.brandLabel) ||
          (selectedStyles.has("Minimalist") && /regular/i.test(p.title));
        if (!ok) return false;
      }
      if (selectedColor && p.color !== selectedColor) return false;
      if (selectedSizes.size) {
        const overlap = p.sizes.some((s) => selectedSizes.has(s));
        if (!overlap) return false;
      }
      if (p.price < minP || p.price > maxP) return false;
      return true;
    });
  }, [brandQuery, selectedStyles, selectedColor, selectedSizes, priceRange]);

  const toggleStyle = (s) => {
    const next = new Set(selectedStyles);
    next.has(s) ? next.delete(s) : next.add(s);
    setSelectedStyles(next);
  };
  const toggleSize = (s) => {
    const next = new Set(selectedSizes);
    next.has(s) ? next.delete(s) : next.add(s);
    setSelectedSizes(next);
  };

  return (
    
    <section className="w-full bg-white">
      <Navbar/>
      <Topbanner/>
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 pt-8 pb-12">
        {/* Header row (matches your earlier section) */}
        <div className="flex items-center justify-between">
          <h2 className="text-[28px] leading-[1.2] font-medium text-black">Top100</h2>
          <a href="#" className="text-[12px] font-normal text-gray-600 hover:text-black inline-flex items-center gap-2">
            View all
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
            </svg>
          </a>
        </div>

        <div className="mt-6 grid grid-cols-12 gap-6">
          {/* ==================== SIDEBAR ==================== */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-3">
            {/* All Categories title */}
            <div className="mb-4 flex items-center gap-2 text-[14px] font-semibold text-gray-800">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h8v8H4zM4 16h8v4H4zM16 4h4v16h-4z"/></svg>
              All Categories
            </div>

            {/* BRAND */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">BRAND</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>
              <div className="mt-2 relative">
                <input
                  value={brandQuery}
                  onChange={(e) => setBrandQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full rounded-md border border-gray-200 px-3 py-2 text-[12px] placeholder:text-gray-400 focus:outline-none"
                />
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M12.9 14.32a8 8 0 111.41-1.41l4.39 4.39-1.41 1.41-4.39-4.39z"/></svg>
              </div>
            </div>

            <div className="my-4 border-t border-gray-200" />

            {/* MODEL (with counts) */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">MODEL</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>
              <ul className="mt-2 space-y-3 text-[12px] text-gray-700">
                {MODEL_ORDER.map((m) => (
                  <li key={m} className="flex items-center justify-between">
                    <span>{m}</span>
                    <span className="text-gray-400">{MODEL_COUNTS[m]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="my-4 border-t border-gray-200" />

            {/* STYLE (checkboxes) */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">STYLE</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>
              <div className="mt-2 max-h-[220px] overflow-auto pr-1">
                <ul className="space-y-2 text-[13px]">
                  {STYLE_LIST.map((s) => {
                    const checked = selectedStyles.has(s);
                    return (
                      <li key={s} className="flex items-center gap-2">
                        <input
                          id={`style-${s}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleStyle(s)}
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor={`style-${s}`} className="text-gray-700">{s}</label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="my-4 border-t border-gray-200" />

            {/* COLOR (swatches + tooltip-like label) */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">COLOR</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {COLOR_SWATCHES.map(({ name, hex }) => {
                  const active = selectedColor === hex;
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setSelectedColor(active ? null : hex)}
                      className="relative h-6 w-6 rounded-full ring-1 ring-black/10"
                      title={name}
                      style={{ backgroundColor: hex }}
                    >
                      {active && <span className="absolute inset-0 grid place-items-center text-white text-[12px]">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-4 border-t border-gray-200" />

            {/* SIZE (chips) */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">SIZE</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {["2XS","XS","S","M","L","XL","2XL","3XL"].map((s) => {
                  const on = selectedSizes.has(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSize(s)}
                      className={`h-8 rounded-md border px-2 text-[12px] ${on ? "border-gray-800 text-gray-900 bg-white" : "border-gray-200 text-gray-500 bg-gray-50"}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-4 border-t border-gray-200" />

            {/* PRICE */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-gray-700 tracking-wide">PRICE</span>
                <svg className="h-3 w-3 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z"/></svg>
              </div>

              <div className="mt-4">
                <DualSlider min={0} max={500} value={priceRange} onChange={setPriceRange} />
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-md border border-gray-200 p-2 text-center text-[12px]">$ {Math.min(...priceRange)}</div>
                  <div className="rounded-md border border-gray-200 p-2 text-center text-[12px]">$ {Math.max(...priceRange)}</div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[12px] text-gray-400">
                  <span>Minimum $200</span>
                  <span>Maximum $500</span>
                </div>
              </div>
            </div>
          </aside>

          {/* ==================== PRODUCTS ==================== */}
          <div className="col-span-12 md:col-span-9 lg:col-span-9">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {filtered.map((p, idx) => (
                 <Link key={p.id} href={`/components/top100all/${p.id}`} className="block group">
                <article key={`${p.title}-${idx}`} className="rounded-[16px] overflow-hidden bg-white shadow-[0_10px_30px_rgba(17,24,39,0.08)] ring-1 ring-black/5">
                  <div className="relative h-[380px] w-full bg-[#F3F4F6]">
                    <Image src={p.img} alt={p.brand} fill sizes="(max-width: 640px) 100vw, 280px" className="object-cover object-center" priority={idx < 2} />
                  </div>
                  <div className="px-6 py-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-[12px] font-bold text-black">{p.brand}</div>
                        <div className="mt-1 text-[10px] text-gray-500">{p.title}</div>
                      </div>
                      <button type="button" className="p-1 rounded-full hover:bg-gray-100"><Heart /></button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Stars />
                      <span className="text-[13px] text-gray-500">({p.reviews})</span>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-[14px] font-extrabold text-[#FF2E00]">${p.price}</span>
                      <span className="text-[14px] text-gray-400 line-through">{p.priceOld}</span>
                      <span className="text-[12px] text-[#FF2E00] font-semibold">{p.off}</span>
                    </div>
                  </div>
                </article>
                </Link>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-lg border border-dashed border-gray-300 p-10 text-center text-gray-500">
                  No products match your filters.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <Footer/>
    </section>
  );
}

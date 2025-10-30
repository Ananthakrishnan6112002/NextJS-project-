// src/app/components/magsafe/page.jsx
"use client";
import { useState, useMemo, useEffect } from "react";
import Image from "next/image";

// 1) Your slides (UNCHANGED)
const SLIDES = [
  {
    heading: "Magsafe",
    text:
      "Snap on a magnetic case, wallet, or both. And get faster wireless charging.",
    img: "/images/iphone.png",
    bg: "#F6D9CC",
  },
  {
    heading: "MagSafe Wallet",
    text:
      "Click-on magnetic wallets to carry cards securely — snap off in a second.",
    img: "/images/iphone.png",
    bg: "#FF3355",
  },
  {
    heading: "MagSafe Charger",
    text:
      "Perfectly aligned charging. Drop, click, and power up — fast and easy.",
    img: "/images/iphone.png",
    bg: "#d9ccf6",
  },
];

// 2) Component (functions UNCHANGED)
export default function MagSafeBanner() {
  const [index, setIndex] = useState(0);
  const slide = useMemo(() => SLIDES[index], [index]);

  const prev = () => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  return (
    <section className="w-full bg-[#F6D9CC]" style={{ backgroundColor: slide.bg }}>
      {/* 2xl left EXACTLY as you had; only sm/md/lg/xl are adjusted */}
      <div
        className="
          relative mx-auto max-w-[1240px]
          h-[150px] sm:h-[170px] md:h-[200px] lg:h-[220px] xl:h-[220px] 2xl:h-[200px]
          px-4 sm:px-5 md:px-6
        "
      >
        {/* Left arrow (visible from sm and up) */}
        <button
          type="button"
          aria-label="Previous"
          onClick={prev}
          className="
            hidden sm:grid place-items-center
            absolute left-2 top-1/2 -translate-y-1/2
            h-8 w-8 rounded-full text-gray-700 hover:bg-black/5
          "
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <path d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5A1 1 0 1112.707 5.293L8.414 9.586l4.293 4.293a1 1 0 010 1.414z" />
          </svg>
        </button>

        {/* Content grid */}
        <div className="grid h-full grid-cols-1 md:grid-cols-12">
          {/* Text column (centered on small, original at ≥md) */}
          <div className="order-2 md:order-1 md:col-span-5 flex items-center">
            <div
              key={`text-${index}`}
              className="
                w-full text-center md:text-left
                px-4 sm:px-6 md:pl-10 md:pr-4
                transition-opacity duration-300
              "
            >
              <h3 className="tracking-[0.08em] text-[16px] md:text-[24px] font-bold text-[#465D6B] uppercase">
                {slide.heading}
              </h3>
              <p className="mt-2 mx-auto md:mx-0 max-w-[560px] text-[14px] md:text-[20px] font-medium leading-[1.5] text-[#2B4450]/90">
                {slide.text}
              </p>
            </div>
          </div>

          {/* Images column (centered on small; EXACT original at 2xl) */}
          <div className="order-1 md:order-2 md:col-span-7 relative">
            {/* Responsive size; lock EXACT at 2xl */}
            <div
              className="
                relative mx-auto md:mx-0
                h-[140px] sm:h-[165px] md:h-[200px] lg:h-[210px] xl:h-[210px] 2xl:h-[200px]
                w-[220px] sm:w-[300px] md:w-[380px] lg:w-[460px] xl:w-[480px] 2xl:w-[500px]
              "
            >
              {/* At small screens: relative & centered; at 2xl keep your absolute placement */}
              <div
                className="
                  relative h-full w-full
                  2xl:absolute 2xl:top-[0px] 2xl:right-[100px] 2xl:flex 2xl:items-end 2xl:justify-end 2xl:pr-6
                "
              >
                <Image
                  key={`img-${index}`}
                  src={slide.img}
                  alt="Phone"
                  fill
                  sizes="(max-width: 640px) 220px, (max-width: 768px) 300px, (max-width: 1024px) 380px, (max-width: 1536px) 480px, 500px"
                  className="object-contain"
                  priority={index === 0}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right arrow (visible from sm and up) */}
        <button
          type="button"
          aria-label="Next"
          onClick={next}
          className="
            hidden sm:grid place-items-center
            absolute right-2 top-1/2 -translate-y-1/2
            h-8 w-8 rounded-full text-gray-700 hover:bg-black/5
          "
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <path d="M7.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5A1 1 0 117.293 14.707L11.586 10 7.293 5.707a1 1 0 010-1.414z" />
          </svg>
        </button>
      </div>
    </section>
  );
}

// src/app/components/section1/page.jsx
"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Section() {
  const categories = [
    { key: "Women", image: "/images/women.jpg", color: "bg-blue-600/85" },
    { key: "Male", image: "/images/Men.jpg", color: "bg-red-600/85" },
    { key: "Mother-Child", image: "/images/mother.jpg", color: "bg-violet-600/85" },
    { key: "Home & Furniture", image: "/images/home.jpg", color: "bg-yellow-600/85" },
    { key: "Super market", image: "/images/supermarket.jpg", color: "bg-green-600/85" },
    { key: "Cosmetics", image: "/images/cosmetics.jpg", color: "bg-orange-600/85" },
    { key: "Shoe & Bag", image: "/images/shoebag.jpg", color: "bg-pink-600/85" },
    { key: "Electronic", image: "/images/electronic.jpg", color: "bg-gray-600/85" },
    { key: "Sport & Outdoor", image: "/images/sport.jpg", color: "bg-violet-600/85" },
    { key: "Best seller", image: "/images/best seller.jpg", color: "bg-yellow-600/85" },
  ];

  const [active, setactive] = useState(categories[0].key);
  const current = categories.find((c) => c.key === active);

  return (
    <>
      {/* CATEGORY STRIP */}
      <div
        className="
          font-lato flex
          py-3 sm:py-4 md:py-5
          overflow-x-auto xl:overflow-visible
          no-scrollbar
          mx-4 md:px-4 md:mx-3 lg:mx-2 2xl:mx-16 
          gap-4 lg:gap-4 xl:gap-14 md:gap-3 
        "
      >
        {categories.map((i) => (
          <button
            key={i.key}
            onClick={() => setactive(i.key)}
            className={
              `
              shrink-0
              text-[13px] sm:text-[14px]
              hover:cursor-pointer
              px-2 py-1 rounded
              transition-colors
              ` +
              (active === i.key ? " text-orange-500" : " text-gray-500")
            }
          >
            {i.key}
          </button>
        ))}
      </div>

      {/* HERO STRIP */}
      <div
        className="
          relative mb-10 sm:mb-14 lg:mb-16 2xl:mb-20
          grid
          grid-cols-1
          md:grid-cols-[1.2fr_1.1fr]
          lg:grid-cols-[1.1fr_1.1fr]
          2xl:grid-cols-[1.25fr_1fr_1fr]  /* keep original at 2xl */
          gap-0
        "
      >
        {/* LEFT IMAGE (sticks to col 1 at <=xl; equals your original at 2xl) */}
        <div className="relative col-span-1">
          <Image
            src={current.image}
            width={597}
            height={460}
            alt=""
            className="
              w-full object-cover 
              h-[220px] sm:h-[300px] md:h-[360px] lg:h-[420px] 2xl:h-[480px] /* keep 2xl */
            "
            priority
          />
          {/* Post sticker – show from lg; keep your exact 2xl absolute coords */}
          <Image
            src="/images/post.svg"
            width={238}
            height={163}
            alt=""
            className="
              hidden lg:block
              absolute z-30
              top-16 left-12   /* good visual on lg/xl */
              2xl:top-40 2xl:left-118 /* keep your 2xl */
            "
          />
        </div>

        {/* RIGHT COLOR PANEL (spans 1 col at md/lg, 2 cols at 2xl) */}
        <div
          className={`
            relative  overflow-hidden
            ${current.color}
            h-[220px] sm:h-[300px] md:h-[360px] lg:h-[420px] 2xl:h-[480px] /* keep 2xl */
            col-span-1
            2xl:col-span-2  /* keep original 2-col span at 2xl */
          `}
        >
          {/* Headline – center on small, absolute at 2xl with your exact offsets */}
          <div
            className="
              absolute inset-x-4 top-6 text-center
              md:inset-auto md:left-8 md:top-10 md:text-left
              lg:left-10 lg:top-12
              2xl:top-30 2xl:left-55  /* keep your 2xl */
              uppercase font-bold font-lato
              text-[18px] sm:text-[22px] md:text-[26px] lg:text-[30px] 2xl:text-[32px]
              drop-shadow text-white
            "
          >
            Kimonos, Caftans & Pareos
          </div>

          {/* Subhead */}
          <div
            className="
              absolute inset-x-4 top-[58px] text-center
              md:inset-auto md:left-8 md:top-[118px] md:text-left
              lg:left-10 lg:top-[110px]
              2xl:top-51 2xl:left-62  /* keep your 2xl */
              font-lato font-medium
              text-[14px] sm:text-[18px] md:text-[20px] lg:text-[24px] 2xl:text-[28px]
              drop-shadow text-white
            "
          >
            Poolside glam included From $4.99
          </div>

          {/* CTA */}
      <Link
  href="components/top100all"
  className="
    absolute
    left-1/2 -translate-x-1/2 top-[120px]
    md:translate-x-0 md:left-8 md:top-[180px]
    lg:left-10 lg:top-[170px]
    2xl:top-73 2xl:left-85
    inline-flex items-center justify-center
    bg-[#4172DC] text-white rounded-sm
    h-[44px] w-[190px] text-[13px]
    sm:h-[48px] sm:w-[210px]
    md:h-[50px] md:w-[220px]
    lg:h-[52px] lg:w-[230px]
    2xl:h-[56px] 2xl:w-[243px] 2xl:text-[14px]
    z-20
  "
>
  <Image
    width={30}
    height={30}
    src="/images/icon.svg"
    alt=""
    className="mr-2 h-[20px] w-[20px] md:h-[24px] md:w-[24px] 2xl:h-[30px] 2xl:w-[30px]"
  />
  SHOP NOW
</Link>
          {/* Top decorative image – full bleed in its container */}
          <Image
            src="/images/top.png"
            width={1100}
            height={460}
            alt=""
            className="
              absolute inset-0 w-full h-full object-cover
              opacity-70 md:opacity-80
              pointer-events-none
            "
          />
        </div>
      </div>
    </>
  );
}

/* hide scrollbar utility (optional) */
const noScrollbar = `
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

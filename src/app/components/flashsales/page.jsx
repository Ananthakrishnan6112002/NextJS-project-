// src/app/components/flashsales/page.jsx
import Image from "next/image";
import Link from "next/link";

// Design-only data (same as your 2xl design)
const products = [
  {
    title: "Tonny Black",
    subtitle: "Shoulder bag-White-Plain",
    img: "/images/bag.png",
    priceNow: "$69.99",
    priceOld: "$129.99",
    badge: "- 40%",
  },
  {
    title: "Reebok",
    subtitle: "Women’s Powder sneakers",
    img: "/images/shoe.png",
    priceNow: "$112.02",
    priceOld: "$129.99",
    badge: "- 40%",
  },
  {
    title: "Patso",
    subtitle: "Shoulder bag-Pink-Plain",
    img: "/images/bag2.png",
    priceNow: "$69.99",
    priceOld: "$129.99",
    badge: "- 40%",
  },
  {
    title: "Sketchers",
    subtitle: "Sport-shoe 2102",
    img: "/images/shoe2.png",
    priceNow: "$80.00",
    priceOld: "$129.99",
    badge: "- 40%",
  },
];

/* -------------------- small bits -------------------- */
function DealHeader() {
  return (
    <div className="pt-3 sm:pt-4 pb-2 text-center">
      <div className="text-[14px] sm:text-[15px] 2xl:text-[16px] font-semibold text-gray-400">
        Deal of the Day
      </div>

      <div className="mt-2 sm:mt-3 flex items-center justify-center gap-3 sm:gap-4">
        {[
          { n: "12", l: "hour" },
          { n: "43", l: "min" },
          { n: "12", l: "sec" },
        ].map((t, idx, arr) => (
          <div key={idx} className="flex items-center gap-3 sm:gap-4">
            <div className="text-[16px] sm:text-[18px] 2xl:text-[18px] font-bold tracking-[0.02em] text-black">
              {t.n}
            </div>
            {idx < arr.length - 1 && (
              <div className="text-gray-400 text-[16px] sm:text-[18px] -mt-1">:</div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-1 flex items-center justify-center gap-10 sm:gap-12 text-[11px] sm:text-[12px] text-gray-400">
        <span>hour</span>
        <span>min</span>
        <span>sec</span>
      </div>
    </div>
  );
}

function Stars() {
  return (
    <div className="flex items-center gap-1">
      {[...Array(4)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="#F59E0B"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#D1D5DB" aria-hidden="true">
        <path d="M22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24z" />
      </svg>
      <span className="ml-2 text-[12px] sm:text-[13px] text-gray-400">(54)</span>
    </div>
  );
}

/* -------------------- component -------------------- */
export default function FlashSales() {
  return (
    <section className="w-full bg-white">
      {/* Keep 2xl padding EXACTLY as your design; scale down below */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10 xl:px-12 2xl:px-14 py-8 md:py-10 2xl:py-14">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-[22px] sm:text-[24px] md:text-[26px] 2xl:text-[28px] leading-[1.2] font-medium text-black">
            Flash Sales
          </h2>

          <Link
            href="/components/allitems-flash"
            className="text-[13px] sm:text-[14px] text-gray-600 hover:text-black inline-flex items-center gap-2"
          >
            View all
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
            </svg>
          </Link>
        </div>

        {/* Cards grid (unchanged at 2xl; responsive below) */}
        <div className="mt-6 sm:mt-8 2xl:mt-10 grid gap-4 sm:gap-6 md:gap-7 lg:gap-6 xl:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, idx) => (
            <article
              key={idx}
              className="
                rounded-[12px] sm:rounded-[14px] 2xl:rounded-[16px]
                bg-white
                shadow-[0_8px_24px_rgba(17,24,39,0.07)] 2xl:shadow-[0_10px_30px_rgba(17,24,39,0.08)]
                ring-1 ring-black/5
              "
            >
              {/* Deal header */}
              <DealHeader />

              {/* Product image 
                  Keep exact 2xl size (w-290 x h-180). Scale smartly below 2xl. */}
              <div className="mx-auto mt-2 relative w-full max-w-[260px] h-[160px] sm:max-w-[280px] sm:h-[170px] md:max-w-[300px] md:h-[190px] lg:max-w-[280px] lg:h-[180px] 2xl:max-w-[290px] 2xl:h-[180px]">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover"
                  priority={idx < 2}
                />
              </div>

              {/* Text block */}
              <div className="px-6 sm:px-7 2xl:px-8 pt-6 2xl:pt-8 pb-6 2xl:pb-8">
                <h3 className="text-[15px] sm:text-[16px] font-semibold text-black">{p.title}</h3>
                <p className="mt-1 text-[11px] sm:text-[12px] text-gray-500">{p.subtitle}</p>

                {/* Stars */}
                <div className="mt-3">
                  <Stars />
                </div>

                {/* Prices (keep badge & sizing at 2xl) */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[13px] sm:text-[14px] font-bold font-lato text-[#EB5757]">
                    {p.priceNow}
                  </span>
                  <span className="text-[11px] sm:text-[12px] font-lato text-gray-400 line-through">
                    {p.priceOld}
                  </span>
                  <span
                    className="
                      ml-1 inline-flex h-[14px] sm:h-[16px] items-center
                      bg-[#FF2E00] px-1 text-[8px] font-semibold text-white
                      2xl:h-[16px]
                    "
                  >
                    {p.badge}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

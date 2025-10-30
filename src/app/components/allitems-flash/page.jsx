import Image from "next/image";
import Link from "next/link";
// Design-only component matching the screenshot. Static markup (no timers).
// Place your product images under /public/images/ as shown below.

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

function DealHeader() {
  return (
    <div className="pt-4 pb-2 text-center">
      <div className="text-[16px] font-semibold text-gray-400">Deal of the Day</div>
      <div className="mt-3 flex items-center justify-center gap-4">
        {[
          { n: "12", l: "hour" },
          { n: "43", l: "min" },
          { n: "12", l: "sec" },
        ].map((t, idx, arr) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="text-[18px] font-bold tracking-[0.02em] text-black">{t.n}</div>
            {idx < arr.length - 1 && (
              <div className="text-gray-400 text-[18px] -mt-1">:</div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-center gap-12 text-[12px] text-gray-400">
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
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="#F59E0B"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      ))}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="#D1D5DB"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24z"/></svg>
      <span className="ml-2 text-[13px] text-gray-400">(54)</span>
    </div>
  );
}

export default function Allflash() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:py-14">
        {/* Section header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[40px] leading-[1.2] font-semibold text-black">Flash Sales</h2>
          <Link href="/" className="text-[14px] text-gray-600 hover:text-black inline-flex items-center gap-2">
            Go to home
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"/>
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, idx) => (
            <article
              key={idx}
              className="rounded-[16px] bg-white shadow-[0_10px_30px_rgba(17,24,39,0.08)] ring-1 ring-black/5"
            >
              {/* Deal header */}
              <DealHeader />

              {/* Product image */}
              <div className="mx-auto mt-2 text-[16px] h-[180px] w-[290px] relative">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  
                  className="object-cover   "
                  priority={idx < 2}
                />
              </div>

              {/* Text block */}
              <div className="px-8 pt-8 pb-8">
                <h3 className="text-[16px] font-semibold text-black">{p.title}</h3>
                <p className="mt-1 text-[12px] text-gray-500">{p.subtitle}</p>

                {/* Stars */}
                <div className="mt-3">
                  <Stars />
                </div>

                {/* Prices */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[14px] font-bold font-lato text-[#EB5757]">{p.priceNow}</span>
                  <span className="text-[12px] font-lato text-gray-400 line-through">{p.priceOld}</span>
                  <span className="ml-1 inline-flex h-[16px] items-center  bg-[#FF2E00] px-1 text-[8px] font-semibold text-white">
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

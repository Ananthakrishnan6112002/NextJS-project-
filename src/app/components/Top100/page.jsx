import Image from "next/image";
import Link from "next/link";
const items = [
  {
    brand: "Mango",
    title: "Kimono & Caftan - Black - Regular fit",
    img: "/images/2.jpg",
    priceNow: "$228",
    priceOld: "$290",
    off: "-10%",
    rating: 4,
    reviews: 289,
  },
  {
    brand: "Zara",
    title: "Midi top- Daily fit",
    img: "/images/3.jpg",
    priceNow: "$95",
    priceOld: "$145",
    off: "-7%",
    rating: 4,
    reviews: 523,
  },
  {
    brand: "Uniqlo",
    title: "Midi atlas Slim fit - bohemian",
    img: "/images/1.jpg",
    priceNow: "$125",
    priceOld: "$156",
    off: "-8%",
    rating: 4,
    reviews: 86,
  },
  {
    brand: "Mango dress",
    title: "Kimono & Caftan - Colorful - Night club fit",
    img: "/images/4.jpg",
    priceNow: "$365",
    priceOld: "$487",
    off: "-15%",
    rating: 5,
    reviews: 121,
  },
];

function Stars({ count = 5, value = 4 }) {
  return (
    <div className="flex items-center gap-1">
      
       <Image src="/images/star.svg" width={100} height={100} alt=""/>
    
    </div>
  );
}

function Heart() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-gray-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M12 21s-6.5-4.35-9-7.74C1.23 11.17 2.12 8 5.2 8c1.9 0 3.04 1.16 3.8 2.12C9.76 9.16 10.9 8 12.8 8c3.08 0 3.97 3.17 2.2 5.26C18.5 16.65 12 21 12 21z" />
    </svg>
  );
}

export default function Top100() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-12 pt-8 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[28px] leading-[1.2] font-medium text-black">Top100</h2>
          <Link href="/components/top100all" className="text-[12px] font-normal text-gray-600 hover:text-black inline-flex items-center gap-2">
            View all
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"/>
            </svg>
          </Link>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p, idx) => (
            <article key={idx} className="rounded-[16px] overflow-hidden bg-white shadow-[0_10px_30px_rgba(17,24,39,0.08)] ring-1 ring-black/5">
              {/* Image area */}
              <div className="relative h-[380px] w-full bg-[#F3F4F6]">
                <Image
                  src={p.img}
                  alt={p.brand}
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover object-center"
                  priority={idx < 2}
                />
              </div>

              {/* Info area */}
              <div className="px-6 py-5">
                {/* Top row: brand + heart */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[12px] font-bold text-black">{p.brand}</div>
                    <div className="mt-1 text-[10px] text-gray-500">{p.title}</div>
                  </div>
                  <button type="button" className="p-1 rounded-full hover:bg-gray-100">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="black" class="size-7">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
</svg>

                  </button>
                </div>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                  <Stars value={p.rating} />
                  <span className="text-[13px] text-gray-500">({p.reviews})</span>
                </div>

                {/* Prices */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[14px] font-extrabold text-[#FF2E00]">{p.priceNow}</span>
                  <span className="text-[14px] text-gray-400 line-through">{p.priceOld}</span>
                  <span className="text-[12px] text-[#FF2E00] font-semibold">{p.off}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

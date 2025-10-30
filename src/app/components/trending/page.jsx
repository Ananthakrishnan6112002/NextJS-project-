import Image from "next/image";

const items = [
  {
    title: "Cool & Sexy Calvin Klein",
    subtitle: "Dotted dress-Casual",
    img: "/images/2girl.jpg",
    badge: true,
    price: "$89",
  },
  {
    title: "Cool & Sexy Calvin Klein",
    subtitle: "Dotted dress-Casual",
    img: "/images/onegirl.jpg",
    badge: false,
    price: "$89",
  },
  {
    title: "beige coat Zara",
    subtitle: "Cream-Brown-Formal",
    img: "/images/1sitgirl.jpg",
    badge: true,
    price: "$102",
  },
];

function Badge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#16A34A] px-3 py-2 text-[10px] font-normal text-white shadow-sm">
      <Image src="/images/new.svg" height={15} width={15} alt=""/>
      New Arrivals
    </span>
  );
}

export default function Trending() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-12 pt-8 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[32px] md:text-[28px] leading-[1.2] font-medium text-black">Trending must-haves</h2>
          <a href="#" className="text-[14px] text-gray-600 hover:text-black inline-flex items-center gap-2">
            View all
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"/>
            </svg>
          </a>
        </div>

        {/* Cards */}
        <div className="mt-6 grid gap-6 md:gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p, idx) => (
            <article key={idx} className="rounded-[8px] overflow-hidden bg-white ring-1 ring-black/5 shadow-[0_10px_30px_rgba(17,24,39,0.08)]">
              <div className="relative h-[300px] md:h-[400px]">
                <Image src={p.img} alt={p.title} fill sizes="(max-width: 868px) 100vw, 380px" className="object-cover" priority={idx < 2} />
                {p.badge && (
                  <div className="absolute left-4 top-4">
                    <Badge />
                  </div>
                )}
              </div>

              {/* Bottom dark panel */}
              <div className="bg-[#262626] text-white px-5 md:px-6 py-4 md:py-5">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 pr-4">
                    <h3 className="text-[16px] md:text-[18px] font-bold truncate">{p.title}</h3>
                    <p className="mt-2 text-[12px] md:text-[14px] text-gray-400 truncate">{p.subtitle}</p>
                  </div>
                  <a
                    href="#"
                    className="shrink-0 inline-flex items-center justify-center gap-2 rounded-[10px] border border-white bg-transparent px-4 h-[40px] text-[14px] hover:bg-white/10"
                  >
                    <span className="font-medium text-[14px]">{p.price}</span>
                    <span className="opacity-90 font-semibold text-[14px]">Shop Now</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

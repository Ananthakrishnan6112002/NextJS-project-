// src/app/components/you-might-also-like.jsx
import Image from "next/image";

const items = [
  { title: "SHORT PRINTED DRESS", img: "/images/ad1.jpg", now: "$69.99", old: "$129.99", off: "-40%", cartPrice: "$39" },
  { title: "SHORT PRINTED DRESS", img: "/images/ad2.jpg", now: "$69.99", old: "$129.99", off: "-40%", cartPrice: "$42" },
  { title: "SHORT PRINTED DRESS", img: "/images/ad3.jpg", now: "$69.99", old: "$129.99", off: "-40%", cartPrice: "$65" },
  { title: "SHORT PRINTED DRESS", img: "/images/ad4.jpg", now: "$69.99", old: "$129.99", off: "-40%", cartPrice: "$28" },
];

export default function add() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1380px] px-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold tracking-wide text-black">
            YOU MIGHT ALSO LIKE
          </h2>

          {/* Nav box (decorative) */}
          <div className="flex rounded-md border border-gray-300">
            <button
              type="button"
              className="grid h-8 w-8 place-items-center text-gray-700"
              aria-label="prev"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                <path d="M12.7 15.3a1 1 0 01-1.4 0l-5-5a1 1 0 010-1.4l5-5a1 1 0 111.4 1.4L8.4 9.6l4.3 4.3a1 1 0 010 1.4z" />
              </svg>
            </button>
            <button
              type="button"
              className="grid h-8 w-8 place-items-center border-l border-gray-300 text-gray-700"
              aria-label="next"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                <path d="M7.3 4.7a1 1 0 011.4 0l5 5a1 1 0 010 1.4l-5 5a1 1 0 11-1.4-1.4l4.3-4.3-4.3-4.3a1 1 0 010-1.4z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Responsive grid:
            - mobile: 1 col
            - md (tablet): 2 cols
            - lg (laptop): 4 cols (all items in one row)
        */}
        <div className="grid gap-y-10 gap-x-[86px] grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductRow key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductRow({ title, img, now, old, off, cartPrice }) {
  return (
    <div className="grid grid-cols-[120px_1fr] items-start gap-5">
      {/* image */}
      <div className="relative h-[120px] w-[120px] overflow-hidden rounded bg-gray-100 ring-1 ring-black/5">
        <Image src={img} alt={title} fill className="object-cover" sizes="120px" />
      </div>

      {/* details */}
      <div>
        <h3 className="text-[16px] font-semibold uppercase text-gray-900">
          {title}
        </h3>

        <div className="mt-1.5 flex items-center gap-3">
          <span className="text-[16px] font-semibold text-[#FF2E00]">{now}</span>
          <span className="text-[14px] text-gray-500 line-through">{old}</span>
          <span className="rounded-sm bg-[#FF2E00] px-2 py-[2px] text-[12px] font-semibold text-white">
            {off}
          </span>
        </div>

        {/* price + add to cart */}
        <div className="mt-4 inline-flex items-stretch rounded-md border border-gray-300">
          <span className="grid h-10 w-[84px] place-items-center rounded-l-[6px] bg-gray-100 text-[14px] text-gray-900">
            {cartPrice}
          </span>
          <button
            type="button"
            className="h-10 rounded-r-[6px] px-4 text-[14px] font-medium text-gray-800"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

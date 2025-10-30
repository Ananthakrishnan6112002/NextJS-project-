import Image from "next/image";

export default function PromoSplitBanners() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-12 py-6 md:py-8">
        <div className="grid gap-6 md:gap-7 md:grid-cols-2">
          {/* Card 1 */}
          <article className="grid grid-cols-[1fr_1fr]  overflow-hidden ring-1 ring-black/5 bg-white">
            {/* Left text block */}
            <div className="bg-[#C0383A] text-white p-6 md:p-8 md:py-20  flex items-center">
              <div>
                <h3 className="text-[36px] leading-[1.15] md:text-[32px] font-extrabold">
                  Never‑Ending
                  <br />
                  Summer
                </h3>
                <p className="mt-3 text-[14px] md:text-[28px] opacity-95">
                  Throwback Shirts &
                  <br />
                  all‑day dressed
                </p>
                <a href="#" className="mt-5 inline-block underline text-[20px]">
                  Exlople all category
                </a>
              </div>
            </div>
            {/* Right image */}
            <div className="relative h-[220px] md:h-[380px]">
              <Image
                src="/images/red.png"
                alt="Never‑Ending Summer"
                fill
                sizes="(max-width: 768px) 50vw, 600px"
                className="object-fit"
                priority
              />
            </div>
          </article>

          {/* Card 2 */}
          <article className="grid grid-cols-[1fr_1fr]  overflow-hidden ring-1 ring-black/5 bg-white">
            {/* Left text block */}
            <div className="bg-[#1D5159] text-white p-6 md:p-8 flex items-center">
              <div>
                <h3 className="text-[28px] leading-[1.15] md:text-[36px] font-extrabold">
                  The most
                  <br />
                  famous sport
                  <br />
                  brands
                </h3>
                <p className="mt-3 text-[14px] md:text-[28px] opacity-95">
                  Get in gym essentials
                </p>
                <a href="#" className="mt-5 inline-block underline text-[20px]">
                  Exlople all category
                </a>
              </div>
            </div>
            {/* Right image */}
            <div className="relative h-[220px] md:h-[380px]">
              <Image
                src="/images/green.png"
                alt="Sport brands"
                fill
                sizes="(max-width: 768px) 50vw, 600px"
                className="object-fill"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export default function Division2() {
  return (
    <section className="w-full bg-white">
      <div
        className="
          mx-auto max-w-[1440px]
          px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-12
          py-6 md:py-8 lg:mb-16
        "
      >
        <div
          className="
            grid
            gap-4 sm:gap-5 md:gap-7
            grid-cols-1 md:grid-cols-2
          "
        >
          {/* Card 1 */}
          <article
            className="
              grid
              grid-cols-1 md:grid-cols-[1fr_1fr]
              overflow-hidden
              ring-1 ring-black/5 bg-white
              rounded-[8px] md:rounded-[10px] 2xl:rounded-[10px]
            "
          >
            {/* Left text block */}
            <div
              className="
                bg-[#D11FB5] text-white
                p-5 sm:p-6 md:p-8 md:py-16 lg:py-6 xl:py-20 2xl:p-8 2xl:py-20
                flex items-center
              "
            >
              <div>
                <h3
                  className="
                    font-extrabold leading-[1.15]
                    text-[26px] sm:text-[30px] md:text-[32px] lg:text-[34px] 2xl:text-[36px]
                  "
                >
                  Never-Ending
                  <br />
                  Summer
                </h3>

                <p
                  className="
                    mt-3 opacity-95
                    text-[14px] sm:text-[18px] md:text-[20px] lg:text-[24px] 2xl:text-[28px]
                  "
                >
                  Throwback Shirts &<br />
                  all-day dressed
                </p>

                <a
                  href="#"
                  className="
                    mt-4 sm:mt-5 inline-block underline
                    text-[16px] sm:text-[18px] md:text-[20px] 2xl:text-[20px]
                  "
                >
                  Exlople all category
                </a>
              </div>
            </div>

            {/* Right image */}
            <div
              className="
                relative
                h-[200px] sm:h-[260px] md:h-[340px] lg:h-[380px] 2xl:h-[380px]
              "
            >
              <Image
                src="/images/rose.jpg"
                alt="Never-Ending Summer"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
                priority
              />
            </div>
          </article>

          {/* Card 2 */}
          <article
            className="
              grid
              grid-cols-1 md:grid-cols-[1fr_1fr]
              overflow-hidden
              ring-1 ring-black/5 bg-white
              rounded-[8px] md:rounded-[10px] 2xl:rounded-[10px]
            "
          >
            {/* Left text block */}
            <div
              className="
                bg-[#0186C4] text-white
                p-5 sm:p-6 md:p-8 lg:py-6 xl:py-20 lg:p-10 2xl:p-8
                flex items-center
              "
            >
              <div>
                <h3
                  className="
                    font-extrabold leading-[1.15]
                    text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] 2xl:text-[36px]
                  "
                >
                  The most
                  <br />
                  famous sport
                  <br />
                  brands
                </h3>

                <p
                  className="
                    mt-3 opacity-95
                    text-[14px] sm:text-[18px] md:text-[20px] lg:text-[24px] 2xl:text-[28px]
                  "
                >
                  Get in gym essentials
                </p>

                <a
                  href="#"
                  className="
                    mt-4 sm:mt-5 inline-block underline
                    text-[16px] sm:text-[18px] md:text-[20px] 2xl:text-[20px]
                  "
                >
                  Exlople all category
                </a>
              </div>
            </div>

            {/* Right image */}
            <div
              className="
                relative
                h-[200px] sm:h-[260px] md:h-[340px] lg:h-[380px] 2xl:h-[380px]
              "
            >
              <Image
                src="/images/blue.jpg"
                alt="Sport brands"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

// src/app/components/topbanner/page.jsx
import Image from "next/image";
import Link from "next/link";
export default function Topbanner() {
  return (
    <header className="w-full bg-[#1F1F1F] font-lato text-white">
      {/* Keep your exact 2xl spacing; add responsive tweaks for smaller breakpoints */}
      <div
        className="
          mx-auto w-full max-w-[1440px]
          flex items-center
          px-4 py-2
          sm:px-5 sm:py-[10px]
          2xl:px-5 2xl:py-[10px] 2xl:mr-5
          gap-4 md:gap-6 2xl:gap-0
          flex-wrap md:flex-nowrap
        "
      >
        {/* Left cluster */}
        <div
          className="
            flex items-center gap-4 sm:gap-6 md:gap-8
            mr-0 md:mr-6 lg:mr-10 2xl:mr-20
            order-1
          "
        >
          <div className="flex items-center mr-0 2xl:mr-4">
            <Image
              src="/images/categories.svg"
              width={28}
              height={28}
              alt="Categories"
              quality={100}
              className="shrink-0"
            />
            <span className="ml-2 text-[16px] sm:text-[18px] 2xl:text-[20px] font-normal leading-none tracking-[0.01em]">
              Categories
            </span>
          </div>

          {/* Currency */}
          <div className="hidden sm:flex items-center text-[#D1D5DB] text-[12px] leading-none">
            <select
              className="bg-transparent outline-none hover:text-white focus:text-white"
              aria-label="Currency"
            >
              <option value="USD" className="text-black">
                USD
              </option>
            </select>
          </div>

          {/* Language */}
          <div className="hidden sm:flex items-center text-[#D1D5DB] text-[12px] leading-none">
            <select
              className="bg-transparent outline-none hover:text-white focus:text-white"
              aria-label="Language"
            >
              <option value="English" className="text-black">
                English
              </option>
              <option value="Hindi" className="text-black">
                Hindi
              </option>
              <option value="Tamil" className="text-black">
                Tamil
              </option>
              <option value="French" className="text-black">
                French
              </option>
            </select>
          </div>
        </div>

        {/* Divider (hide on small) */}
        <div className="hidden md:block h-[46px] md:h-[56px] 2xl:h-[66px] w-px bg-white/20 order-2" />

        {/* Center promo */}
        <div
          className="
            order-4 md:order-3
            w-full md:w-auto
            min-w-0
            flex md:block
            justify-center md:justify-start
            px-0 md:px-6 lg:px-12 2xl:px-20
          "
        >
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Product image */}
            <div className="relative h-[48px] w-[56px] sm:h-[58px] sm:w-[68px] shrink-0">
              <Image
                src="/images/trimmer.png"
                alt="Weekly Men's Toiletries"
                fill
                sizes="(max-width: 768px) 56px, 68px"
                className="object-cover mt-1 sm:mt-2"
                priority
              />
            </div>
            <div className="flex flex-col">
              <p className="truncate text-[11px] sm:text-[12px] font-bold text-[#E5E7EB]">
                Weekly Men's Toiletries Coupons.
              </p>
              <p className="truncate text-[11px] sm:text-[12px] font-normal text-[#9CA3AF]">
                We extend exclusive discounts to our male clientele
              </p>
            </div>
          </div>
        </div>

        {/* Divider (hide on small) */}
        <div className="hidden md:block h-[46px] md:h-[56px] 2xl:h-[66px] w-px bg-white/20 order-5" />

        {/* Right actions */}
        <nav
          className="
            order-3 md:order-6
            flex items-center gap-6 sm:gap-8 lg:gap-10 2xl:gap-12
            ml-auto md:ml-6 lg:ml-10 2xl:ml-14
          "
        >
          {/* Sign in */}
          <a
            href="#"
            className="flex items-center gap-2 text-[13px] sm:text-[14px] text-[#E5E7EB] hover:text-white"
          >
            <Link href="/auth">
            <Image
              src="/images/Sign in.svg"
              width={28}
              height={18}
              quality={100}
              alt="Sign in"
            /></Link> 
            <span className="hidden sm:inline tracking-wider leading-none">
              <Link href="/auth"> Sign in</Link>
            </span>
          </a>

          {/* Favorites */}
          <a
            href="#"
            className="flex items-center gap-2 text-[13px] sm:text-[14px] text-[#E5E7EB] hover:text-white"
          >
            <Image
              src="/images/favorides.svg"
              width={28}
              height={18}
              quality={100}
              alt="Favorites"
            />
            <span className="hidden sm:inline tracking-wider leading-none">
              Favorites
            </span>
          </a>

          {/* Cart */}<Link href="/cart">
          <div
            href="#"
            className="relative flex items-center gap-2 text-[13px] sm:text-[14px] text-[#E5E7EB] hover:text-white"
          > 
            <Image
              src="/images/card.svg"
              width={28}
              height={18}
              quality={100}
              alt="Cart"
            />
            <span className="hidden sm:inline tracking-wider leading-none">
            Cart
            </span> 
          </div></Link>
        </nav>
      </div>
    </header>
  );
}

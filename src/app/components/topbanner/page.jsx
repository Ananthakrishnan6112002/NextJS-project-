import Image from "next/image";


export default function Topbanner() {
  return (
    <header className="w-full bg-[#1F1F1F] font-lato mb-4 text-white">
      <div className="mx-auto w-full max-w-[1440px] py-[10px] px-5 mr-5 flex items-center">
        {/* Left cluster */}
        <div className="flex items-center  gap-8 mr-20">
          <div className="flex items-center mr-4 ">
            {/* Categories icon */}
            <Image src="/images/categories.svg"width={28} quality={100} height={28} />
            <span className="text-[20px] font-normal leading-none tracking-[0.01em]">Categories</span>
          </div>

          {/* Currency */}
          <div className="hidden sm:flex items-center  text-[#D1D5DB] text-[12px] font-normal leading-none">
            <select><option value="USD">USD</option></select>
           
          </div>

          {/* Language */}
         <div className="hidden sm:flex items-center text-[#D1D5DB] text-[12px] font-normal leading-none">
            <select ><option  value="English">English</option>
            <option className="bg-white text-black" value="Hindi">Hindi</option>
            <option className="bg-white text-black" value="English">Tamil</option>
            <option className="bg-white text-black" value="English">French</option>
            </select>
           
          </div>
        </div>

        {/* Divider */}
         <div className="hidden md:block h-[66px] w-px bg-white/20" />

        {/* Center promo */}
        <div className="flex px-20 min-w-0 ">
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Product image */}
            <div className="relative h-[58px] w-[68px] shrink-0">
              <Image
                src="/images/trimmer.png"
                alt="Promo"
                fill
                
                className="object-cover mt-2"
              />
            </div>
            <div className="flex flex-col leading-5.5">
              <p className="text-[12px] font-bold text-[#E5E7EB] truncate">
                Weekly Men's Toiletries Coupons.
              </p>
              <p className="text-[12px] font-normal text-[#9CA3AF] truncate">
                We extend exclusive discounts to our male clientele
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block h-[66px] w-px bg-white/20" />

        {/* Right actions */}
        <nav className="pl-6 ml-14 flex items-center gap-12">
          {/* Sign in */}
          <a href="#" className="flex items-center gap-2 text-[14px] text-[#E5E7EB] hover:text-white">
             <Image src="/images/Sign in.svg"width={28} quality={100} height={18} />
            <span className="hidden sm:inline tracking-wider leading-none">Sign in</span>
          </a>

          {/* Favorites */}
          <a href="#" className="flex items-center gap-2 text-[14px] text-[#E5E7EB] hover:text-white">
              <Image src="/images/favorides.svg"width={28} quality={100} height={18} />
            <span className="hidden sm:inline leading-none tracking-wider">Favorites</span>
          </a>

          {/* Cart */}
          <a href="#" className="relative flex items-center gap-2 text-[14px] text-[#E5E7EB] hover:text-white">
            <Image src="/images/card.svg"width={28} quality={100} height={18} />
            <span className="hidden sm:inline tracking-wider leading-none">Cart</span>
            
          </a>
        </nav>
      </div>
    </header>
  );
}

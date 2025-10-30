// src/app/components/navbar/page.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gray-100">
      {/* TOP ROW — keep your exact 2xl styles, add responsive tweaks below them */}
      <div
        className="
          flex items-center
          px-4 py-4
          sm:px-6
          lg:px-8
          2xl:px-[76px] 2xl:py-6 2xl:flex 2xl:items-center
        "
      >
        {/* Left: Logo */}
        <div className="flex items-center">
  <Link
    href="/"
    className="inline-flex items-center gap-2"  // <-- make the link a flex row
  >
    <Image
      alt="logo"
      className="h-8 w-10 sm:h-9 sm:w-12 2xl:w-[50px] 2xl:h-[40px] 2xl:mt-1 align-middle" // align-middle avoids baseline gap
      width={100}
      height={100}
      src="/images/logo.png"
      priority
    />
    <span
      className="
        text-[22px] font-bold leading-none
        sm:text-[26px]
        lg:text-[28px]
        xl:text-[30px]
        2xl:font-lato 2xl:text-[34px] 2xl:font-[700] 2xl:text-black
      "
    >
      Luminae
    </span>
  </Link>
</div>


        {/* MOBILE: Hamburger */}
        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="
            ml-auto inline-flex items-center justify-center rounded-md p-2
            text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300
            lg:hidden
          "
        >
          {/* icon changes when open */}
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>

        {/* CENTER: Search (visible from md+, collapses on mobile) */}
        <div
          className="
            ml-3 hidden flex-1 items-center
            md:flex
            2xl:ml-8 2xl:border-2 2xl:px-2 2xl:rounded-sm 2xl:flex 2xl:border-gray-200 2xl:max-w-[640px]
            2xl:flex-[unset]
            border border-gray-200 rounded-md px-2 py-1 md:max-w-[520px] lg:max-w-[640px]
          "
        >
          <input
            type="text"
            placeholder="Search Products"
            className="
              w-full border-0 bg-transparent text-sm outline-none
              placeholder:text-gray-400 placeholder:font-medium
              2xl:placeholder:font-[500] 2xl:placeholder:text-[14px]
            "
          />
          <select
            className="
              ml-2 shrink-0 rounded-md border  bg-white px-2 py-1 text-sm
              md:text-[14px] text-black
              2xl:border-0 2xl:bg-transparent 2xl:px-0 2xl:py-0 2xl:font-lato 
            "
          >
            <option className="tracking-widest text-black">All categories</option>
            <option>T-shirts</option>
            <option>Caps</option>
            <option>shirts</option>
            <option>Jeans</option>
          </select>

          <div className="ml-3 hidden h-6 border-l md:block 2xl:ml-4 2xl:h-8 2xl:mt-2" />
          <div className="hidden md:block 2xl:px-3">
            <Image src="/images/Vector.jpg" className="mt-1 h-5 w-7 " width={20} height={20} alt="" />
          </div>
        </div>

        {/* RIGHT: Nav links + social (hidden on mobile, show from lg) */}
        <nav
          className="
            ml-6 hidden items-center lg:flex
            2xl:space-x-16 2xl:ml-24
            space-x-6 xl:space-x-10
          "
        >
          <Link href="/components/aboutus" className="text-[14px] text-gray-600">
            About us
          </Link>
          <Link href="/about" className="text-[14px] text-gray-600">
            Blog
          </Link>
          <Link href="/about" className="text-[14px] text-gray-600">
            Contact us
          </Link>
          <Link href="/about" className="text-[14px] text-gray-600">
            Help &amp; support
          </Link>
        </nav>

        <div className="ml-4 hidden lg:block 2xl:ml-[136px]">
          {/* your original 'ml-34' kept for 2xl via explicit pixel to avoid Tailwind warning */}
          <Image src="/images/social.png" height={24} width={100} alt="" className="h-6 w-auto" />
        </div>
      </div>

      {/* MOBILE DROPDOWN (slides under header) */}
      <div
        className={`
          lg:hidden border-t border-gray-100
          ${open ? "block" : "hidden"}
        `}
      >
        {/* Mobile search */}
        <div className="px-4 pb-4 pt-3">
          <div className="flex items-center rounded-md border border-gray-200 px-3 py-2">
            <input
              type="text"
              placeholder="Search Products"
              className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            <select className="ml-2 rounded border border-gray-200 bg-white px-2 py-1 text-sm text-gray-900">
              <option>All categories</option>
              <option>T-shirts</option>
              <option>Caps</option>
              <option>shirts</option>
              <option>Jeans</option>
            </select>
          </div>
        </div>

        {/* Mobile links */}
        <nav className="space-y-1 px-4 pb-4 text-sm">
          <Link href="/about" className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-50">
            About us
          </Link>
          <Link href="/about" className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-50">
            Blog
          </Link>
          <Link href="/about" className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-50">
            Contact us
          </Link>
          <Link href="/about" className="block rounded-md px-2 py-2 text-gray-700 hover:bg-gray-50">
            Help &amp; support
          </Link>

          <div className="mt-2 flex items-center gap-3 px-2">
            <Image src="/images/social.png" height={18} width={90} alt="" className="h-5 w-auto" />
          </div>
        </nav>
      </div>
    </header>
  );
}

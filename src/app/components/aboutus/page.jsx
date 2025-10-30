// src/app/about/components/AboutIntro.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";

import Navbar from "../navbar/page";
import Topbanner from "../topbanner/page";
import Footer from "../footer/page";

export default function AboutIntro() {
  return (
    <>
      <Navbar />
      <Topbanner />

      {/* ---------- Intro block ---------- */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          {/* Top: breadcrumb */}
          <div className="mb-4 text-[12px] text-gray-500">
            <span className="cursor-pointer">
              <Link href="/">Homepage</Link>
            </span>
            <span className="mx-2">›</span>
            <span className="text-gray-600">About us</span>
          </div>

          {/* Two-column layout: content + quote card */}
          <div className="grid items-start gap-8 md:gap-10 lg:grid-cols-[1fr_auto]">
            {/* LEFT: copy block */}
            <div className="max-w-[720px]">
              <p className="mb-2 text-[14px] font-medium text-gray-700">
                Let’s get to know Luminae
              </p>

              {/* Headline */}
              <h1 className="text-[26px] sm:text-[28px] md:text-[32px] lg:text-[34px] 2xl:text-[36px] leading-[1.25] tracking-[-0.01em] text-[#111827]">
                Providing the best experience to make
                <br className="hidden sm:block" />
                your{" "}
                <span className="text-[#2563EB] underline decoration-transparent">
                  Online Shopping
                </span>
              </h1>

              {/* Paragraph */}
              <p className="mt-5 max-w-[760px] text-[12px] sm:text-[12.5px] md:text-[13px] leading-[1.9] text-[#4B5563]">
                At Luminae, we are more than just an online store – we are your
                ultimate destination for an unparalleled shopping experience. Our
                journey began with a simple yet powerful idea: to create a
                platform that not only offers a wide array of products but also
                fosters a sense of community and connection among our customers.
              </p>

              {/* Stats row */}
              <div className="mt-7 grid max-w-[720px] grid-cols-3 gap-6">
                <div>
                  <div className="text-[20px] sm:text-[22px] 2xl:text-[24px] font-extrabold text-[#2563EB]">
                    20+
                  </div>
                  <div className="mt-1 text-[12px] text-gray-500">
                    Shopping category
                  </div>
                </div>
                <div>
                  <div className="text-[20px] sm:text-[22px] 2xl:text-[24px] font-extrabold text-[#2563EB]">
                    10+
                  </div>
                  <div className="mt-1 text-[12px] text-gray-500">
                    Different Territory
                  </div>
                </div>
                <div>
                  <div className="text-[20px] sm:text-[22px] 2xl:text-[24px] font-extrabold text-[#2563EB]">
                    4M+
                  </div>
                  <div className="mt-1 text-[12px] text-gray-500">
                    Happy Client
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: quote card */}
            <div className="relative flex justify-center lg:block">
              {/* speech icon bubble */}
              <div className="absolute -top-4 right-[40%] md:right-[46%] grid h-10 w-10 place-items-center rounded-full bg-[#E8F0FF] shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#2563EB]"
                  fill="currentColor"
                >
                  <path d="M7 11c0-2.761 2.239-5 5-5h1v2h-1a3 3 0 00-3 3h2v4H7v-4zm7 0c0-2.761 2.239-5 5-5h1v2h-1a3 3 0 00-3 3h2v4h-4v-4z" />
                </svg>
              </div>

              <div className="w-[260px] sm:w-[300px] md:w-[320px] 2xl:w-[340px] rounded-[10px] border border-[#E5E7EB] bg-[#F3F7FF] px-6 py-6 text-center shadow-[0_6px_18px_rgba(17,24,39,0.08)]">
                <p className="text-[13px] sm:text-[14px] font-medium leading-[1.5] text-[#374151]">
                  We have made many
                  <br />
                  people satisfied with our
                  <br />
                  <span className="font-semibold">Platform</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Service block ---------- */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,540px)_1fr]">
            {/* LEFT: title + copy + feature cards */}
            <div>
              <p className="text-[18px] sm:text-[20px] lg:text-[22px] 2xl:text-[24px] text-gray-700">
                Know our service
              </p>

              <h2 className="mt-2 text-[32px] sm:text-[38px] md:text-[40px] lg:text-[44px] 2xl:text-[46px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#111827]">
                We offer the best service
                <br />
                that will{" "}
                <span className="text-[#2563EB] underline decoration-transparent">
                  make it easier
                </span>
              </h2>

              <p className="mt-4 max-w-[620px] text-[13px] sm:text-[14px] lg:text-[16px] 2xl:text-[18px] leading-[1.9] text-[#4B5563]">
                Discover unparalleled convenience with our top-tier service,
                designed to make your shopping experience smoother than ever.
                Experience shopping made effortless through our exceptional
                service that puts your needs at the forefront.
                <br />
                <br />
                Elevate your shopping journey with our unmatched service,
                redefining convenience and satisfaction.
              </p>

              {/* feature cards (2 x 2) */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Card
                  icon={<BagIcon />}
                  title="Full category shop"
                  text="Explore our comprehensive online store where you'll find a diverse range of products across multiple categories, all curated to cater to your various needs and …"
                />
                <Card
                  icon={<DiscountIcon />}
                  title="Extraordinary discount"
                  text="Experience unparalleled savings on a wide selection of premium products that enhance your lifestyle without compromising on quality…"
                />
                <Card
                  icon={<TruckIcon />}
                  title="Free Cargo"
                  text="Enjoy the convenience of free cargo services, ensuring your purchases are delivered right to your doorstep without any additional cost. Experience seamless…"
                />
                <Card
                  icon={<HeadsetIcon />}
                  title="24-hour customer service"
                  text="Our commitment to exceptional customer care means our 24-hour customer service team is always available to assist you, ensuring your inquiries and concerns…"
                />
              </div>
            </div>

            {/* RIGHT: big rounded image with location pill */}
            <div className="relative">
              {/* rounded container: small screens get soft radius; 2xl keeps exact big TL radius */}
              <div className="relative overflow-hidden rounded-[28px] 2xl:rounded-[0px] 2xl:rounded-tl-[150px]">
                {/* location pill */}
                <div className="absolute right-4 top-4 2xl:right-20 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-[12px] text-gray-700 shadow">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 2xl:h-6 2xl:w-6 text-[#2563EB]"
                    fill="currentColor"
                  >
                    <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                  </svg>
                  Melbourne, Australia
                </div>

                {/* Image wrapper: responsive heights, but keep 2xl exact size/offset */}
                <div className="relative h-[380px] sm:h-[480px] md:h-[560px] lg:h-[680px] xl:h-[760px] w-full 2xl:ml-24 2xl:h-[1024px] 2xl:w-[580px]">
                  <Image
                    src="/images/aboutus.jpg"
                    alt="Our service team"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact block ---------- */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* LEFT: Dark form panel */}
            <div className="bg-[#222222] text-white px-5 sm:px-8 lg:px-12 py-8 lg:py-10">
              <h1 className="leading-tight">
                <span className="block text-[26px] sm:text-[32px] lg:text-[40px] 2xl:text-[46px] font-semibold">
                  Tell us about your
                </span>
                <span className="block text-[26px] sm:text-[32px] lg:text-[40px] 2xl:text-[46px] font-semibold text-[#F2B31A] mt-1">
                  Concerns
                </span>
              </h1>

              <form className="mt-8 space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-[12px] text-[#D6D6D6] mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A6A6]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                        <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5c0-3-4-5.5-9-5.5z" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      placeholder="Enter Your Name here"
                      className="h-[44px] w-full rounded-[4px] border border-gray-300 bg-transparent pl-10 pr-3 text-[13px] placeholder:text-[#8F8F8F] outline-none focus:border-[#5F86F2]"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[12px] text-[#D6D6D6] mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A6A6]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </span>
                    <input
                      type="email"
                      placeholder="Enter Your Email here"
                      className="h-[44px] w-full rounded-[4px] border border-gray-300 bg-transparent pl-10 pr-3 text-[13px] placeholder:text-[#8F8F8F] outline-none focus:border-[#5F86F2]"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[12px] text-[#D6D6D6] mb-2">
                    Description
                  </label>
                  <textarea
                    placeholder="Tell us about your concerns"
                    className="min-h-[150px] w-full rounded-[4px] border border-gray-300 bg-transparent p-3 text-[13px] placeholder:text-[#8F8F8F] outline-none focus:border-[#5F86F2] resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="button"
                  className="w-full h-[44px] rounded-[4px] bg-[#3B6FE8] text-white text-[12px] font-semibold tracking-wide hover:bg-[#2f61d6] transition-colors"
                >
                  SEND
                </button>
              </form>
            </div>

            {/* RIGHT: Image panel */}
            <div className="relative min-h-[300px] sm:min-h-[380px] md:min-h-[520px] lg:min-h-[560px]">
              <Image
                src="/images/women.jpg"
                alt="Contact side visual"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );

  /* ---------- Local helpers (unchanged functions) ---------- */
  function Card({ icon, title, text }) {
    return (
      <div className="rounded-[12px] bg-white p-5">
        <div className="text-center flex flex-col items-center">
          <div className="mb-3 grid h-10 w-10 place-items-center rounded-md bg-[#E8F0FF] text-[#2563EB]">
            {icon}
          </div>
          <div className="text-[13px] font-semibold text-[#111827]">{title}</div>
        </div>
        <p className="mt-2 line-clamp-3 text-[12px] leading-[1.8] text-[#6B7280]">
          {text}
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-2 bg-[#4172DC] px-12 py-[9px] text-[14px] font-bold tracking-wide text-white"
        >
          READ MORE
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <path d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707A1 1 0 118.707 5.293l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" />
          </svg>
        </button>
      </div>
    );
  }

  function BagIcon() {
    return (
      <Image src="/images/service.png" width={30} height={30} alt="Discount Icon" />
    );
  }
  function DiscountIcon() {
    return (
      <Image src="/images/discount.svg" width={30} height={30} alt="Discount Icon" />
    );
  }
  function TruckIcon() {
    return (
      <Image src="/images/cargo.svg" width={30} height={30} alt="Discount Icon" />
    );
  }
  function HeadsetIcon() {
    return (
      <Image src="/images/customer.svg" width={30} height={30} alt="Discount Icon" />
    );
  }
}

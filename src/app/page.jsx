// src/app/page.jsx  (SERVER component — no "use client")
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "./api/auth/[...nextauth]/route"; // adjust path if different

import Navbar from "./components/navbar/page";
import Topbanner from "./components/topbanner/page";
import Section from "./components/section1/page";
import FlashSales from "./components/flashsales/page";
import Top100 from "./components/Top100/page";
import Trending from "./components/trending/page";
import PromoSplitBanners from "./components/division/page";
import MagSafeBanner from "./components/magsafe/page";
import Division2 from "./components/division2/page";
import Footer from "./components/footer/page";
import Image from "next/image";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    // Send them to your combined Sign in / Sign up page
    redirect("/auth?callbackUrl=/");
  }

  // If we reach here, user is authenticated — render your normal homepage
  return (
    <div>
      <Navbar />
      <Topbanner />
      <Section />
      <FlashSales />
      <Trending />
      <Top100 />
      <PromoSplitBanners />
      <MagSafeBanner />
      <Division2 />
       <footer className="w-full bg-white">
            {/* Light blue footer background */}
            <div className="bg-[#D5E5ED] xl:mt-30">
              <div className="mx-auto max-w-[1240px] px-6 pt-16 pb-10 md:pb-16">
                {/* Floating subscribe card */}
                <div className="mx-auto -mt-24 md:-mt-28 mb-10 md:mb-14 w-full max-w-[650px] rounded-[12px] bg-[#7296AB] px-6 md:px-10 py-8 md:py-8 text-white shadow-[0_10px_30px_rgba(17,24,39,0.12)]">
                  <h3 className="text-center text-[36px] leading-[1.15] font-semibold">Luminae Store</h3>
                  <p className="mt-3 text-center text-[14px] md:text-[18px] opacity-95">
                    Register your email not to miss the last minutes off+ Free delivery
                  </p>
                  {/* Email input */}
                  <form className="mx-auto mt-6 flex h-[46px] w-full max-w-[320px] items-center rounded-md bg-white pl-4 pr-2 ring-1 ring-black/10">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 text-[14px] text-[#6B7280] outline-none placeholder:text-[#9CA3AF]"
                    />
                    <button type="submit" aria-label="Subscribe" className="grid h-9 w-9 place-items-center rounded-md  text-black hover:bg-[#5e7e8e]">
                      {/* paper plane icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                        <path d="M2.01 21l20.49-9L2.01 3 2 10l15 2-15 2z"/>
                      </svg>
                    </button>
                  </form>
                </div>
      
                {/* Links grid */}
                <div className="grid ml-30 gap-8 md:grid-cols-4">
                  <div>
                    <h4 className="text-[14px] font-semibold text-[#111827]">Company</h4>
                    <ul className="mt-4 space-y-4 text-[14px] text-[#4B5563]">
                      <li><a href="#" className="hover:underline">About Us</a></li>
                      <li><a href="#" className="hover:underline">Our Store</a></li>
                      <li><a href="#" className="hover:underline">Contact us</a></li>
                    </ul>
                  </div>
      
                  <div>
                    <h4 className="text-[14px] font-semibold text-[#111827]">Career Opportunities</h4>
                    <ul className="mt-4 space-y-4 text-[14px] text-[#4B5563]">
                      <li><a href="#" className="hover:underline">Selling Programs</a></li>
                      <li><a href="#" className="hover:underline">Advertise</a></li>
                      <li><a href="#" className="hover:underline">Cooperation</a></li>
                    </ul>
                  </div>
      
                  <div>
                      <h4 className="text-[14px] font-semibold text-[#111827]">How to Buy</h4>
                      <ul className="mt-4 space-y-4 text-[14px] text-[#4B5563]">
                              <li><a href="#" className="hover:underline">Making Payments</a></li>
                              <li><a href="#" className="hover:underline">Delivery Options</a></li>
                              <li><a href="#" className="hover:underline">Buyer Protection</a></li>
                              <li><a href="#" className="hover:underline">New User Guide</a></li>
                    </ul>
                  </div>
      
                  <div>
                    <h4 className="text-[14px] font-semibold text-[#111827]">Help</h4>
                    <ul className="mt-4 space-y-4 text-[14px] text-[#4B5563]">
                      <li><a href="#" className="hover:underline">Contacts Us</a></li>
                      <li><a href="#" className="hover:underline">FAQ</a></li>
                      <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
               <footer className="w-full bg-white">
            <div className="mx-auto max-w-[1340px] mb-10 px-6 pt-4">
              {/* Row 1: Payments left, Language right */}
              <div className="flex items-center justify-between">
                {/* Payments */}
                <div className="flex items-center gap-6 opacity-60">
                  {/* VISA */}
                  <Image  
                      width={40}
                      height={44}
                      className="h-[19px] w-auto bg-blend-luminosity greyscale"
                    src="/images/visa.png"
                    alt="VISA"/>
                    
                  {/* Mastercard */}
            
                    <Image  
                      width={40}   className="h-[28px] w-auto bg-blend-luminosity grayscale"
                      height={44}
                    src="/images/mastercard.png"
                    alt="VISA"/>
                  
                  {/* PayPal */}
                 
                     <Image     className="h-[19px] bg-blend-luminosity w-auto greyscale"
                      width={40}
                      height={40}
                    src="/images/paypal.png"
                    alt="VISA"/>
                 
                </div>
      
                {/* Language */}
                <button
                  type="button"
                  className="flex items-center gap-2 text-[14px] text-gray-700"
                  aria-label="Select language"
                >
                  English
                  <svg
                    className="h-4 w-4 text-gray-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M5.23 7.21a.75.75 0 01.53-.21h8.48a.75.75 0 01.53 1.28l-4.24 4.24a.75.75 0 01-1.06 0L5.23 8.28a.75.75 0 010-1.06z" />
                  </svg>
                </button>
              </div>
      
              {/* Divider */}
              <div className="mt-2 border-t-3 border-gray-200" />
      
              {/* Row 2: Address left, Copyright center, Socials right */}
              <div className="flex flex-col items-center gap-4 py-8 md:flex-row md:justify-between">
                {/* Address (left) */}
                <p className="text-[15px] text-gray-800">
                  165-179 Forster Road City of Monash, Melbourne, Australia
                </p>
      
                {/* Copyright (center) */}
                <p className="text-[14px] text-[#9D9D9D] text-center">
                  ©2023 Copyright in reserved for lumine shop
                </p>
      
                {/* Socials (right) */}
                <div className="flex items-center gap-6  text-gray-700">
                  {/* Instagram */}
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-label="Instagram"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                  {/* Facebook */}
                   <Image     className="h-[24px] bg-blend-luminosity w-auto greyscale"
                      width={40}
                      height={40}
                    src="/images/facebook.svg"
                    alt="VISA"/>
                  {/* Paper plane */}
                  <Image     className="h-[24px] bg-blend-luminosity w-auto greyscale"
                      width={40}
                      height={40}
                    src="/images/telegram.svg"
                    alt="VISA"/>
                 
                </div>
              </div>
            </div>
          </footer>
          </footer>
    </div>
  );
}

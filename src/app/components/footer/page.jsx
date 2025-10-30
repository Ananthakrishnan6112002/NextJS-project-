import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      {/* Light blue footer background */}
      <div className="bg-[#D5E5ED] xl:mt-30">
        <div className="mx-auto max-w-[1240px] px-6 pt-16 pb-10 md:pb-16">
          {/* Floating subscribe card */}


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
    
  );
}

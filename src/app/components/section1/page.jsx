"use client";
import { useState } from "react";
import Image from "next/image";
export default function Section() {
  const categories = [
    {
      key: "Women",
      image: "/images/women.jpg",color:"bg-blue-600/85"
    },
    { key: "Male", image: "/images/Men.jpg",color:"bg-red-600/85" },
    { key: "Mother-Child", image: "/images/mother.jpg",color:"bg-violet-600/85" },
    { key: "Home & Furniture", image: "/images/home.jpg",color:"bg-yellow-600/85" },
    { key: "Super market", image: "/images/supermarket.jpg",color:"bg-green-600/85" },
    { key: "Cosmetics", image: "/images/cosmetics.jpg",color:"bg-orange-600/85" },
    { key: "Shoe & Bag", image: "/images/shoebag.jpg",color:"bg-pink-600/85" },
    { key: "Electronic", image: "/images/electronic.jpg",color:"bg-gray-600/85" },
    { key: "Sport & Outdoor", image: "/images/sport.jpg",color:"bg-violet-600/85" },
    { key: "Best seller", image: "/images/best seller.jpg",color:"bg-yellow-600/85" },
  ];
  const [active, setactive] = useState(categories[0].key);
  const current = categories.find((c) => c.key === active);
  return (
    <>
      <div className="py-5 font-lato flex">
        {categories.map((i) => {
          return (
            <div key={i.key}>
              <button
                onClick={() => setactive(i.key)}
                className={
                  "text-[14px] ml-18 hover:cursor-pointer " +
                  (active === i.key ? "text-orange-500" : "text-gray-500")
                }
                key={i.key}
              >
                {i.key}
              </button>
            </div>
          );
        })}
      </div>
      <div className="grid  grid-cols-[1.25fr_1fr_1fr] mb-20 relative">
        <Image
          src={current.image}
          width={597}
          height={460}
          className="col-span-1   h-[480px] object-cover"
          alt=""
        />
        <Image
          src="/images/post.svg"
          width={238}
          height={163}
          className="absolute z-30 top-40 left-118"
          alt=""
        />
        <div className={`relative col-span-2 ${current.color} h-[480px]`}>
          <div className="absolute top-30 left-55 uppercase text-[32px] font-bold font-lato">
            Kimonos, Caftans & Pareos
          </div>
          <div className="absolute top-51 left-62  text-[28px] font-medium font-lato">
            Poolside glam included From $4.99
          </div>
          <button className="z-20 inline-flex justify-center items-center  absolute top-73 left-85 h-[56px] w-[243px] text-[14px] bg-[#4172DC] rounded-sm ">
            <Image
              width={30}
              className="mr-2"
              height={30}
              src="/images/icon.svg"
              alt=""
            />
            SHOP NOW
          </button>
          <Image
            src="/images/top.png"
            width={1100}
            height={460}
            className="col-span-2 h-[480px]"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

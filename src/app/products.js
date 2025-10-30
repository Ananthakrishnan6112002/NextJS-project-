
export const items = [
  {id:1, brand: "Mango", title: "Kimono & Caftan - Black - Regular fit", img: "/images/2.jpg", priceNow: "$228", priceOld: "$290", off: "-10%", rating: 4, reviews: 289 },
  { id:2,brand: "Zara", title: "Midi top- Daily fit", img: "/images/pic.jpg", priceNow: "$95", priceOld: "$145", off: "-7%", rating: 4, reviews: 523 },
  { id:3,brand: "Uniqlo", title: "Midi atlas Slim fit - bohemian", img: "/images/1.jpg", priceNow: "$125", priceOld: "$156", off: "-8%", rating: 4, reviews: 86 },
  { id:4,brand: "Mango dress", title: "Kimono & Caftan - Colorful - Night club fit", img: "/images/4.jpg", priceNow: "$365", priceOld: "$487", off: "-15%", rating: 5, reviews: 121 },
  { id:5,brand: "Ralph", title: "Kimono & Caftan - Black - Regular fit", img: "/images/ralph.png", priceNow: "$228", priceOld: "$290", off: "-10%", rating: 4, reviews: 289 },
  { id:6,brand: "Zara", title: "Midi top- Daily fit", img: "/images/3.jpg", priceNow: "$95", priceOld: "$145", off: "-7%", rating: 4, reviews: 523 },
  { id:7,brand: "Uniqlo", title: "Midi atlas Slim fit - bohemian", img: "/images/uniqlo.png", priceNow: "$125", priceOld: "$156", off: "-8%", rating: 4, reviews: 86 },
  { id:8,brand: "Mango dress", title: "Kimono & Caftan - Colorful - Night club fit", img: "/images/4.jpg", priceNow: "$365", priceOld: "$487", off: "-15%", rating: 5, reviews: 121 },
  { id:9,brand: "Mango", title: "Kimono & Caftan - Black - Regular fit", img: "/images/2.jpg", priceNow: "$228", priceOld: "$290", off: "-10%", rating: 4, reviews: 289 },
  { id:10,brand: "Zara", title: "Midi top- Daily fit", img: "/images/zara.png", priceNow: "$95", priceOld: "$145", off: "-7%", rating: 4, reviews: 523 },
  { id:11,brand: "Uniqlo", title: "Midi atlas Slim fit - bohemian", img: "/images/uniqlo.png", priceNow: "$125", priceOld: "$156", off: "-8%", rating: 4, reviews: 86 },
  { id:12,brand: "Mango dress", title: "Kimono & Caftan - Colorful - Night club fit", img: "/images/4.jpg", priceNow: "$365", priceOld: "$487", off: "-15%", rating: 5, reviews: 121 },
  { id:13,brand: "Ralph", title: "Kimono & Caftan - Black - Regular fit", img: "/images/ralph2.png", priceNow: "$228", priceOld: "$290", off: "-10%", rating: 4, reviews: 289 },
  { id:14,brand: "Zara", title: "Midi top- Daily fit", img: "/images/3.jpg", priceNow: "$95", priceOld: "$145", off: "-7%", rating: 4, reviews: 523 },
  { id:15,brand: "Uniqlo", title: "Midi atlas Slim fit - bohemian", img: "/images/1.jpg", priceNow: "$125", priceOld: "$156", off: "-8%", rating: 4, reviews: 86 },
  { id:16,brand: "Mango dress", title: "Kimono & Caftan - Colorful - Night club fit", img: "/images/4.jpg", priceNow: "$365", priceOld: "$487", off: "-15%", rating: 5, reviews: 121 },
];

export function getProductById(id) {
  const numeric = Number(id);
  return items.find(p => p.id === numeric);
}
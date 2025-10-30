import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "../../../products";
import Navbar from "../../navbar/page";
import Topbanner from "../../topbanner/page";
import Productdetailstab from "../../productdetailstab/page";
import Footer from "../../footer/page";
import ProductClient from "./product-client"; // <-- client wrapper
import Add from "../../add/page";

// optional gallery images to mimic the screenshot
const GALLERY_FALLBACK = [
  "/images/pic.jpg",
  "/images/pic2.jpg",
  "/images/pic3.jpg",
  "/images/pic4.jpg",
  "/images/pic5.jpg",
];

export async function generateMetadata({ params }) {
  const product = getProductById(params.id);
  return {
    title: product ? `${product.brand} – ${product.title}` : "Product",
    description: product ? `${product.brand} ${product.title}` : "",
  };
}

export default function ProductPage({ params }) {
  const product = getProductById(params.id);
  if (!product) return notFound();

  const gallery = [product.img, ...GALLERY_FALLBACK].slice(0, 5);

  return (
    <>
      <Navbar />
      <Topbanner />
      {/* All interactivity lives in the client component below */}
      <ProductClient product={product} gallery={gallery} />
      <Productdetailstab />
      <Add/>
      <Footer />
    </>
  );
}

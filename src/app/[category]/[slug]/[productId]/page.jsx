"use client";
// import { getProductById } from "@/lib/api";
// import { Toaster } from "react-hot-toast";
import Product from "@/components/product/product";
import Rating from "@/components/product/rating";
import BottomBar from "@/components/product/bottom-bar";


export default async function ProductPage() {
  // const productId = params.productId;
  // const product = await getProductById(productId);

  const product = {
    productName : 'Lavender Colour Candle with rose fragrance',
    description: 'Lavender colour candle with the rose fragrance',
    mrp: 5000,
    price: 1000
  };



  return (
    <div className="scrollbar-hide">
      <div
        className={`flex flex-col bg-white gap-4  overflow-x-hidden lg:flex-row`}
      >
        <Product productData={product} />
      </div>
      <BottomBar />
    </div>
  );
}



"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Star } from "lucide-react";
import FeaturedBar from "./featured-bar";
import Image from "next/image";
import { HiOutlineHeart } from "react-icons/hi";
import { FaStar } from "react-icons/fa";

const FALLBACK_CATEGORIES = [
  {
    title: "Best Sellers",
    products: [
      {
        name: "Lavender Bliss",
        price: 299,
        oldPrice: 399,
        discount: "25% off",
        rating: 4.5,
        img: "https://i.pinimg.com/1200x/3c/68/61/3c6861f7c2e4f7184d7c0c85a417f966.jpg",
      },
      {
        name: "Vanilla Dream",
        price: 349,
        oldPrice: 449,
        discount: "22% off",
        rating: 4.2,
        img: "https://i.pinimg.com/1200x/3c/23/a0/3c23a06d1d6ed7ade0b75d58d1967072.jpg",
      },
      {
        name: "Ocean Breeze",
        price: 279,
        oldPrice: 359,
        discount: "20% off",
        rating: 4.7,
        img: "https://i.pinimg.com/736x/8f/91/54/8f915432b1dd10a23754b2078797cd89.jpg",
      },
      {
        name: "Lavender Bliss",
        price: 299,
        oldPrice: 399,
        discount: "25% off",
        rating: 4.5,
        img: "https://i.pinimg.com/1200x/3c/68/61/3c6861f7c2e4f7184d7c0c85a417f966.jpg",
      },
      {
        name: "Vanilla Dream",
        price: 349,
        oldPrice: 449,
        discount: "22% off",
        rating: 4.2,
        img: "https://i.pinimg.com/1200x/3c/23/a0/3c23a06d1d6ed7ade0b75d58d1967072.jpg",
      },
      {
        name: "Ocean Breeze",
        price: 279,
        oldPrice: 359,
        discount: "20% off",
        rating: 4.7,
        img: "https://i.pinimg.com/736x/8f/91/54/8f915432b1dd10a23754b2078797cd89.jpg",
      },
    ],
  },
];

export default function BestSeller({
  apiEndpoint = process.env.NEXT_PUBLIC_CATEGORIES_API || "/api/categories",
  fetchTimeout = 5000, // ms
}) {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  // const [isUsingFallback, setIsUsingFallback] = useState(true);
  // const [isSelected, setIsSelected] = useState(FALLBACK_CATEGORIES[0].title);

  // const isValidCategories = (data) => {
  //   if (!Array.isArray(data)) return false;
  //   return data.every(
  //     (c) => c && typeof c.title === "string" && Array.isArray(c.products)
  //   );
  // };

  // useEffect(() => {
  //   let aborted = false;
  //   const controller = new AbortController();
  //   const timeoutId = setTimeout(() => controller.abort(), fetchTimeout);

  //   async function load() {
  //     try {
  //       const res = await fetch(apiEndpoint, { signal: controller.signal });
  //       if (!res.ok) throw new Error(`status ${res.status}`);
  //       const json = await res.json();

  //       if (aborted) return;

  //       if (isValidCategories(json)) {
  //         setCategories(json);
  //         setIsUsingFallback(false);
  //       } else {
  //         console.warn(
  //           "Fetched categories have unexpected shape — using fallback."
  //         );
  //       }
  //     } catch (err) {
  //       if (err.name === "AbortError") {
  //         console.warn("Categories fetch aborted/timed out — using fallback.");
  //       } else {
  //         console.warn("Could not fetch categories, using fallback. ", err);
  //       }
  //     } finally {
  //       clearTimeout(timeoutId);
  //     }
  //   }

  //   load();

  //   return () => {
  //     aborted = true;
  //     controller.abort();
  //     clearTimeout(timeoutId);
  //   };
  // }, [apiEndpoint, fetchTimeout]);

  return (
    <div className="">
      <FeaturedBar />

      <main className="">
        {categories.map((category, idx) => {
          return (
            <section key={idx} className={`px-0 transition hover:scale-[1.01]`}>
              <div className="flex overflow-x-auto space-x-4 scrollbar-hide p-4">
                {category.products.map((product, pIdx) => {
                  const discount = product.oldPrice
                    ? product.oldPrice - product.price
                    : 0;
                  const discountPercentage = product.oldPrice
                    ? Math.round((discount / product.oldPrice) * 100)
                    : 50;
                  return (
                    <div
                      key={pIdx}
                      className="snap-start relative flex-shrink-0 w-[40vw] sm:w-[40vw] md:w-[25vw] lg:w-[20vw] "
                    >
                      <HiOutlineHeart
                        strokeWidth={2}
                        size={20}
                        className="text-white absolute top-1 right-1 z-10"
                      />
                      <div className="relative aspect-[4/5]">
                        <Image
                          src={product.img}
                          alt={"product image"}
                          fill
                          className={`object-cover rounded-lg`}
                        />
                        <div className="absolute bottom-1 left-1 justify-center items-center px-2 w-fit text-gray-color bg-[rgba(255,255,255,0.8)] rounded-sm font-medium gap-1 text-sm flex flex-row">
                        <FaStar
                          size={12}
                        className="text-cta"
                        />
                        {product.rating}
                      </div>
                      </div>
                      <div className="my-1">
                        <div className=" w-full flex flex-col px-1">
                          <p className="text-sm text-gray-color font-medium line-clamp-2">
                            {product.name}
                          </p>
                          <div className="flex flex-row place-content-between">
                            <div className="flex flex-row gap-2">
                              <div className="flex flex-row text-lg bg-yellow-color font-semibold justify-center items-center">
                                <p>₹</p>
                                <p>{product.price}</p>
                              </div>
                              <div className="flex flex-row text-sm text-silver line-through font-normal justify-center items-center">
                                <p>₹</p>
                                <p>{product.oldPrice || product.price * 1.5}</p>
                              </div>
                            </div>
                            {/* <HiOutlineHeart
                              strokeWidth={1.25}
                              size={20}
                              className="text-black"
                            /> */}
                          </div>
                        </div>

                        <button className="w-full rounded-full text-sm font-semibold p-2 bg-white border my-1 border-dark-gray-color">
                          Add to Bag
                        </button>

                        {/* <button
                          className="my-2 relative inline-block select-none
        rounded-none w-full py-2 font-medium text-sm border border-black
        text-black bg-white
        shadow-[5px_5px_0_#FFF5F2]  
        active:shadow-[0_0px_0_#C0C0C0]
        transition-all duration-75
        active:translate-y-1
        focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                        >
                          Add to Bag
                        </button> */}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}

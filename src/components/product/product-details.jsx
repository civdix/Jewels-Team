"use client";


import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { GoChevronDown, GoChevronUp } from "react-icons/go";

export default function ProductDetails({
  productData
}) {
  const discount = productData.mrp
    ? (productData.mrp - productData.price) / productData.mrp
    : 0.5;
  const discountPercentage = Math.floor(discount * 100);

  const [showDescription, setShowDescription] = useState(true);
  const [showShipping, setShowShipping] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);

  return (
    <div className="flex flex-col w-full gap-4 bg-white py-8 px-4">
      <div className="flex flex-col gap-4 bg-white">
        <p className={`font-medium text-darkGrayColor text-lg leading-none`}>
          {productData.productName}
        </p>
        <div>
          <div className="flex flex-row justify-between items-center">
            <div className="flex flex-row gap-2 justify-center items-center">
              <div className="text-2xl font-semibold text-darkGrayColor bg-yellowColor">
                ₹{productData.price}
              </div>
              <div className="text-xl text-silver line-through font-normal justify-center items-center">
                ₹{productData.mrp || 1.5 * productData.price}
              </div>
            </div>
            <Link href={"https://wa.me/8218174830"} passHref legacyBehavior>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row items-center justify-center gap-2 p-2 px-4 border border-green bg-white rounded-full w-fit h-fit"
              >
                <FaWhatsapp size={20} className="text-green" />
                <p className="text-sm text-green text-center font-semibold ">
                  Chat with us
                </p>
              </a>
            </Link>
          </div>
          <div className="">(inclusive of all taxes)</div>
          <div className="text-white text-sm font-semibold bg-pink rounded-md p-1 w-fit ">
            Save {discountPercentage}%
          </div>
        </div>

        {/* <Variants /> */}

       
      </div>

      <div className=" bg-white text-darkGrayColor  py-4 text-sm ">
        <div className="text-2xl font-semibold text-center pb-4">
          About the product
        </div>
        <div className="flex flex-col gap-4">
          <div
            onClick={() => setShowDescription(!showDescription)}
            className={` flex flex-row place-content-between gap-2 text-darkGrayColor border-b border-silver w-full py-2 text-lg items-center `}
          >
            <p>Description</p>
            {showDescription ? (
              <GoChevronUp size={"1.5rem"} className="text-darkGrayColor" />
            ) : (
              <GoChevronDown size={"1.5rem"} className="text-darkGrayColor" />
            )}
          </div>
          {showDescription && (
            <div className="flex flex-col gap-8">
              <p className="whitespace-pre-line">{productData.description}</p>
              
            </div>
          )}
          <div
            onClick={() => setShowShipping(!showShipping)}
            className={` flex flex-row place-content-between gap-2 text-darkGrayColor border-b border-silver w-full py-2 text-lg items-center `}
          >
            <p>Shipping & Exchange Policy</p>
            {showShipping ? (
              <GoChevronUp size={"1.5rem"} className="text-darkGrayColor" />
            ) : (
              <GoChevronDown size={"1.5rem"} className="text-darkGrayColor" />
            )}
          </div>
          {showShipping && (
            <div className="flex flex-col gap-4 text-grayColor">
              <div className="flex flex-col gap-4">
                <p className="text-pink font-semibold">Shipping Policy</p>
                <p className="leading-none text-sm">
                  All orders are dispatched within 24-48 hours after the order
                  is confirmed.
                </p>
                <p className="leading-none text-sm">
                  The standard delivery time is between 2-7 business days from
                  the date of placing the order.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-pink font-semibold">Exchange Policy</p>
                <p className="leading-none text-sm">
                  Product can be replaced if there are any manufacturing defects
                  within 3 days of delivery.
                </p>
              </div>
            </div>
          )}
          <div
            onClick={() => setShowMoreInfo(!showMoreInfo)}
            className={` flex flex-row place-content-between gap-2 text-darkGrayColor border-b border-silver w-full py-2 text-lg items-center `}
          >
            <p>More Information</p>
            {showMoreInfo ? (
              <GoChevronUp size={"1.5rem"} className="text-darkGrayColor" />
            ) : (
              <GoChevronDown size={"1.5rem"} className="text-darkGrayColor" />
            )}
          </div>
          {showMoreInfo && (
            <div className="flex flex-col gap-4 text-grayColor">
              <div>
                <p className="text-pink font-semibold">
                  Manufactured and Sold by
                </p>
                <p className="leading-none text-sm">Ubaazar pvt ltd.</p>
                <p className="leading-none text-sm">
                  Address: B/75 , Azad Nagar , Mathura - 281004
                </p>
              </div>
              <div>
                <p className="text-pink font-semibold">Customer Care</p>
                <p className="leading-none text-sm">
                  Phone or Whatsapp: +91 8218174830
                </p>
              </div>
              <div>
                <p className="text-pink font-semibold">Country of Origin</p>
                <p className="leading-none text-sm">India</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



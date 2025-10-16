"use client";
import { useRouter } from "nextjs-toploader/app";
import React, { useState } from "react";

//Icons
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { IoChevronForwardOutline } from "react-icons/io5";
import { FiBox, FiHeart, FiLogOut, FiMapPin, FiUser } from "react-icons/fi";

export default function AccountPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-light-background p-2 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 md:min-h-screen bg-white rounded-2xl">
        <div className="p-2">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => {
                  router.push("/account/profile");
                }}
                className={` w-full flex items-center gap-3 text-left text-gray-700 hover:bg-gray-100`}
              >
                <FiUser
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full py-2">
                  <span>Profile</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  router.push("/account/orders");
                }}
                className={`w-full flex items-center gap-3 text-left rounded-md transition-colors text-gray-700 hover:bg-gray-100`}
              >
                <FiBox
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full border-light-gray-color py-2 ">
                  <span>Orders</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  router.push("/account/wishlist");
                }}
                className={`w-full flex items-center gap-3 text-left rounded-md transition-colors text-gray-700 hover:bg-gray-100`}
              >
                <FiHeart
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full border-light-gray-color py-2 ">
                  <span>Favourites</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  router.push("/account/address");
                }}
                className={`w-full flex items-center gap-3 text-left  rounded-md transition-colors text-gray-700 hover:bg-gray-100`}
              >
                <FiMapPin
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full border-light-gray-color py-2 ">
                  <span>Addresses</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>{" "}
            <li>
              <button
                onClick={() => {
                  router.push("/account/payments");
                }}
                className={`w-full flex items-center gap-3 text-left  rounded-md transition-colors text-gray-700 hover:bg-gray-100`}
              >
                <RiMoneyRupeeCircleLine
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full border-light-gray-color py-2 ">
                  <span>Payments</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>
            <li>
              <button
                className={`w-full flex items-center gap-3 text-left  rounded-md transition-colors text-gray-700 hover:bg-gray-100`}
              >
                <FiLogOut
                  className="text-lg p-1 bg-light-background rounded-full"
                  size={"1.75rem"}
                />
                <div className="flex flex-row place-content-between items-center w-full py-2 ">
                  <span>Logout</span>
                  <IoChevronForwardOutline />
                </div>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

"use client";
import React from "react";
import Image from "next/image";
import TryOn from "@/public/images/image/tryon.webp";
import Live from "@/public/images/image/live.webp";
import Bargain from "@/public/images/image/bargain.webp";

export default function Features() {
  return (
    <div className="w-full  mx-auto">
      <div className="flex flex-row justify-center gap-6">
        {/* Left Section - Main Banner */}
        <div className="flex flex-col items-center rounded-xl overflow-hidden">
          {/* Couple Image Placeholder */}
          <div className="relative w-[40vw] h-[30vw]">
            <Image src={TryOn} fill alt="try-on" />
          </div>
          <div className="special-text text-xl font-semibold text-center my-2">
            Virtual try on
          </div>
        </div>

        {/* Right Section - Gifting Memories */}
        <div className="bg-amber-50 flex flex-col justify-center">
          

          <div className="space-y-4">
            {/* Gifts For Wife Card */}
            <div>
            <div className="relative w-[20vw] h-[13vw] rounded-xl overflow-hidden">
            <Image src={Live} fill alt="try-on" />
          </div>
            <div className="special-text text-xl font-semibold text-center my-2">
            Live Streaming
          </div>
            </div>

            {/* Gifts For Husband Card */}
            <div>
            <div className="relative w-[20vw] h-[13vw] rounded-xl overflow-hidden">
            <Image src={Bargain} fill alt="try-on" />
          </div>
            <div className="special-text text-xl font-semibold text-center my-2">
            Bargain with seller
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

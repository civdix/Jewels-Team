"use client";
import React from "react";
import Image1 from "@/public/images/home/whybuyfromus/whybuyfromus_bgimg.avif";
import Image2 from "@/public/images/home/whybuyfromus/whybuyfromus_bgimg2.jpg";
import Image from "next/image";

export default function Whybuyfromus() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `url(${"https://i.pinimg.com/736x/6f/40/60/6f4060937af50a10c4b60c2f5741ec9e.jpg"})` }}
    >

      <div className="relative w-full z-10 p-8 bg-white/40 mx-auto my-14  flex flex-col md:flex-row items-center gap-8">
        <div className="w-full max-w-md md:w-1/2 lg:w-1/3 rounded-lg overflow-hidden flex items-center justify-center">
          <Image
            src={"https://i.pinimg.com/1200x/57/a0/80/57a0808564506ed226ae0b482f37e50c.jpg"}
            alt="Handmade candle"
            width={1200}
            height={800}
            className="w-full h-auto object-contain filter brightness-100 hover:brightness-100 transition duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight">
            Handmade Candles — Crafted with Care
          </h2>
          <p className="text-gray-800 mb-4 leading-relaxed">
            Our candles are hand-poured with attention to detail and lovingly
            packaged — perfect for gifting or creating a warm, calming space in
            your home.
          </p>

          <ul className="space-y-2 text-gray-700">
            <li>• Handcrafted and packaged with love</li>
            <li>• Soothing, natural fragrances for a serene atmosphere</li>
            <li>• Carefully selected ingredients to create a cozy environment</li>
          </ul>
        </div>
      </div>
    </section>
  );
}



"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image1 from "@/public/images/home/carousel/img1.png";
import Image2 from "@/public/images/home/carousel/img2.png";
import Image3 from "@/public/images/home/carousel/img3.png";
import Image4 from "@/public/images/home/carousel/img4.png";
import Image5 from "@/public/images/home/carousel/img5.png";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { PiFlowerFill } from "react-icons/pi";

const AUTOPLAY_DELAY = 5000;


const CarouselImages = () => {
  const images = [Image1, Image2, Image3, Image4, Image5];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Update selected index on scroll
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Setup autoplay
  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_DELAY);

    emblaApi.on("select", onSelect);
    onSelect(); // initial
    return () => clearInterval(autoplay);
  }, [emblaApi, onSelect]);

  return (
    <div className="w-full">
      <div className="text-sm text-center bg-peach p-2 text-cta font-semibold border-t border-cta">
        From love to self-love — light every moment.
      </div>
      {/* Embla Viewport */}
      <div className="overflow-hidden w-full" ref={emblaRef}>
        <div className="flex flex-row">
          {images?.map((img, idx) => (
            <div
              key={idx}
              className="flex-[0_0_100%] relative aspect-[4/5] object-cover overflow-hidden"
            >
              <Image
                src={img}
                alt={`slide-${idx}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators (flower icons from react-icons) */}
      <div className="flex justify-center mt-4">
        {images.map((_, idx) => {
          const isActive = selectedIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              title={`Slide ${idx + 1}`}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-transform focus:outline-none ${
                isActive
                  ? "text-cta-click scale-110"
                  : "text-gray-300  hover:text-cta-hover scale-80"
              }`}
            >
              <PiFlowerFill className="w-5 h-5" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CarouselImages;

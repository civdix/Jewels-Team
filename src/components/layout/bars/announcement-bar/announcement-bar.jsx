"use client";

import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

function AnnouncementBar() {
  return (
    <Carousel
        className="bg-cta text-white text-xs font-semibold p-2 text-center"
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
      >
        <CarouselContent>
          <CarouselItem>FREE SHIPPING</CarouselItem>
          <CarouselItem>CASH ON DELIVERY</CarouselItem>
          <CarouselItem>Try Jewellery Now on <a href="/virtual-try-on" className="text-white underline">Virtual Jewellery Now</a></CarouselItem>
        </CarouselContent>
      </Carousel>
  )
}

export default AnnouncementBar
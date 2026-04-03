import React from 'react'
import Features from './features'
import CloserLook from "@/components/home/featured-videos/closer-look";
import VirtualTryOn from './virtual-tryon';

function Traditional() {
  return (
    <div>
        <Features />
        <CloserLook />
        <VirtualTryOn
          heading="Traditional Jewelry Try On"
          details="Preview traditional pieces on your photo and compare styles instantly."
        />
    </div>
  )
}

export default Traditional
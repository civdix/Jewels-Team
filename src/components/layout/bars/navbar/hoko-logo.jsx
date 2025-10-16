import Image from "next/image";
import React from "react";
import Hoko from "@/public/hoko_logo.webp";
import HokoText from "@/public/hoko_text.webp";

function HokoLogo({onClick}) {
  return (
    <div 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onClick && onClick(); }}
      className="flex flex-row items-center gap-x-4 lg:gap-x-10 p-2 cursor-pointer">
      <div 
        className="relative w-[12vw] lg:w-25 aspect-square">
        <Image
          src={Hoko}
          alt="hoko-logo"
          fill
          style={{ objectFit: "contain" }}
          sizes="15vw"
        />
      </div>
      <div className="relative w-[15vw] lg:w-25 aspect-square">
      <Image
        src={HokoText}
        alt={`hoko-logo`}
        fill
          style={{ objectFit: "contain" }}
          sizes="15vw"
        
      />
      </div>
    </div>
  );
}

export default HokoLogo;

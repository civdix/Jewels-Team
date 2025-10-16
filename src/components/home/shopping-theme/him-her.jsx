import React from "react";
import Image from "next/image";
import Him from "@/public/images/home/shopping-theme/him.png";
import Her from "@/public/images/home/shopping-theme/her.png";
import { FiChevronsLeft } from "react-icons/fi";
import { FiChevronsRight } from "react-icons/fi";

function HimHer() {
  return (
    <div>
      <div className="mt-4 px-2 py-1 w-full bg-gradient-to-r from-white via-peach to-white text-cta font-semibold text-md text-center">
        Shop By Relation
      </div>
      <div className="flex flex-row items-center place-content-evenly">
        <div className="snap-start flex-shrink-0 w-[45vw] flex flex-col gap-2 items-center  overflow-hidden">
          <div className="relative w-full aspect-square">
            <Image
              src={Her}
              alt={"product image"}
              fill
              className="object-cover "
            />
          </div>

          <div className="bg-vivid-red flex flex-row items-center place-content-center w-fit gap-1 px-4 text-white font-semibold p-2 my-2 shadow-md rounded-full text-xs shadow-pink-100">
            <FiChevronsLeft size={20} />
            Shop for HER
          </div>
        </div>

        <div className="snap-start flex-shrink-0 w-[45vw] flex flex-col gap-2 items-center overflow-hidden">
          <div className="relative w-full aspect-square">
            <Image
              src={Him}
              alt={"product image"}
              fill
              className="object-cover"
            />
          </div>
          <button className="bg-dark-green flex flex-row items-center place-content-center w-fit gap-1 px-4 text-white font-semibold rounded-full p-2 my-2 shadow-md shadow-green-100 text-xs">
            Shop for HIM
            <FiChevronsRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default HimHer;

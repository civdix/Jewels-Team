import React from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import Image from "next/image";
// import ubaazarWomen from "@/public/images/ubaazar-women.png";

function Rating({ rating }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars;

  return (
    <div className="flex flex-col gap-4 bg-white overflow-x-hidden">
      <div className="p-4 flex flex-col gap-4">
      <div className="text-2xl font-semibold text-center">
          Customer Ratings
        </div>
        <div className="bg-pink rounded-xl flex flex-row items-end gap-4 justify-center p-2">
          <div className="flex flex-row text-gold items-center justify-center gap-1">
            {Array.from({ length: fullStars }, (_, key) => (
              <FaStar key={key} size={"1.5rem"} className="text-[#FCF596]" />
            ))}

            {halfStar < 1 && (
              <FaStarHalfAlt size={"1.5rem"} className="text-[#FCF596]" />
            )}
            {halfStar == 1 && <FaStar size={"1.5rem"} className="text-[#FCF596]" />}
          </div>
          <p className="text-sm font-semibold text-white ">{rating} out of 5</p>
        </div>
        <p className="text-xs text-center font-normal text-grayColor">
          This rating is calculated based on customer reviews via Whatsapp and
          Instagram Dms
        </p>
      </div>

      <div>
        <p className="text-lg font-semibold px-4 text-center">
          What customers feel about us ?
        </p>

        <div
          className="overflow-x-auto w-full scroll-smooth py-4"
          style={{ whiteSpace: "nowrap" }}
        >
          
        </div>
      </div>

     

    </div>
  );
}

export default Rating;

import React, { useState } from "react";

const FEATURED_CATEGORIES = [
  { title: "Best Seller", slug: "best-seller" },
//   { title: "New Arrival", slug: "new-arrival" },
];

function FeaturedBar() {
  const [selected, setSelected] = useState("best-seller");
  return (
    <div className="mt-4 px-2 py-1 w-full bg-gradient-to-r from-white via-light-pink to-white">
        <div className="flex flex-row items-center place-content-center special-text text-xl gap-4">
          {FEATURED_CATEGORIES.map((value, index) => {
            const isSelected = selected === value.slug;
            return (
              <div
                onClick={() => setSelected(value.slug)}
                className={`flex flex-col text-center  gap-2`}
                key={index}
              >
                <p
                  className={`text-cta  px-2 ${
                    isSelected ? "font-semibold" : "font-normal text-gray-color"
                  }`}
                >
                  {value.title}
                </p>
              </div>
            );
          })}
        </div>
    </div>
  );
}

export default FeaturedBar;

import Image from "next/image";
import React from "react";
import Daily from '@/public/images/home/category/daily.webp';
import Luxury from '@/public/images/home/category/luxury.webp';
import Trendy from '@/public/images/home/category/trendy.webp';
import Rustic from '@/public/images/home/category/rustic.webp';

function Storytelling() {

  return (
    <div>
    <div className="my-4 px-2 py-1 w-full bg-[linear-gradient(to_right,_white_0%,_white_10%,_#FFF5F2_30%,_#FFF5F2_70%,_white_100%)] text-cta special-text font-semibold text-xl text-center">
  Featured Collection
</div>


    <div className="flex flex-row">
      <div className="w-[50vw] space-y-2 p-2">
        <div className="w-full aspect-[9/16] relative">
          <Image
            src={Daily}
            alt="storytelling"
            className="object-cover rounded-xl"
            fill
          />
        </div>
        <div className="w-full aspect-square relative ">
          <Image
            src={Luxury}
            alt="storytelling"
            className="object-cover rounded-xl"
            fill
          />
        </div>
      </div>
      <div className="w-[50vw] space-y-2 p-2">
        <div className="w-full aspect-square relative">
          <Image
            src={Trendy}
            alt="storytelling"
            className="object-cover rounded-xl"
            fill
          />
        </div>
        <div className="w-full aspect-[9/16] relative ">
          <Image
            src={Rustic}
            alt="storytelling"
            className="object-cover rounded-xl"
            fill
          />
        </div>
      </div>
    </div>
    </div>
  );
}

export default Storytelling;

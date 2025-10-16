"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Star } from "lucide-react";
import SearchedProducts from "@/components/home/results";


export default function ProductGrid({
	products = [],
	bgClass = "bg-productbg",
}) {


	return (
		<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0">
			{products.map((product, pIdx) => (
				<div
					key={pIdx}
					className={`min-w-[100px] rounded-xl hover:scale-[1.02] transition flex-shrink-0 p-3 ${bgClass}`}
				>
					<img
						src={product.img}
						alt={product.name}
						className="w-full h-36 object-cover rounded-0 bg-[#E2F0CB]"
					/>
					<div className="mt-2 space-y-1">
						<h3 className="font-medium text-base text-[#22223B]">{product.name}</h3>
						<div className="flex items-center space-x-2">
							<span className="text-base font-bold text-[#FFB4A2]">
								₹{product.price}
							</span>
							<span className="line-through text-silver">
								₹{product.oldPrice}
							</span>
							<span className="text-xs text-[#4EA8DE] bg-[#CAF0F8] rounded px-2 py-0.5">
								{product.discount}
							</span>
						</div>
						<div className="flex items-center bg-dark-green px-2 gap-1 rounded-sm w-fit">
							{/* {renderStars(product.rating)} */<Star fill="white" stroke="white" size={15} />}
							<span className="text-sm text-white font-semibold ">
								{product.rating}
							</span>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Star } from "lucide-react";

const FALLBACK_CATEGORIES = [
	{
		title: "Scented Candles",
		products: [
			{
				name: "Lavender Bliss",
				price: 299,
				oldPrice: 399,
				discount: "25% off",
				rating: 4.5,
				img: "https://i.pinimg.com/1200x/3c/68/61/3c6861f7c2e4f7184d7c0c85a417f966.jpg",
			},
			{
				name: "Vanilla Dream",
				price: 349,
				oldPrice: 449,
				discount: "22% off",
				rating: 4.2,
				img: "https://i.pinimg.com/1200x/3c/23/a0/3c23a06d1d6ed7ade0b75d58d1967072.jpg",
			},
			{
				name: "Ocean Breeze",
				price: 279,
				oldPrice: 359,
				discount: "20% off",
				rating: 4.7,
				img: "https://i.pinimg.com/736x/8f/91/54/8f915432b1dd10a23754b2078797cd89.jpg",
			},
		],
	},
	{
		title: "Decorative Candles",
		products: [
			{
				name: "Rose Pillar",
				price: 499,
				oldPrice: 699,
				discount: "28% off",
				rating: 4.8,
				img: "https://i.pinimg.com/736x/bf/85/e1/bf85e164575e6300f571c1bcb021231f.jpg",
			},
			{
				name: "Rustic Charm",
				price: 399,
				oldPrice: 549,
				discount: "27% off",
				rating: 4.3,
				img: "https://i.pinimg.com/736x/18/1d/6e/181d6eda936c2e08d9a680df2d6419c2.jpg",
			},
			{
				name: "Golden Glow",
				price: 599,
				oldPrice: 799,
				discount: "25% off",
				rating: 4.6,
				img: "https://i.pinimg.com/736x/21/f3/18/21f3189251e36b822b0f63780e177557.jpg",
			},
		],
	},
];

export default function HomeCategories({
	apiEndpoint = process.env.NEXT_PUBLIC_CATEGORIES_API || "/api/categories",
	fetchTimeout = 5000, // ms
}) {
	const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
	const [isUsingFallback, setIsUsingFallback] = useState(true);

	const isValidCategories = (data) => {
		if (!Array.isArray(data)) return false;
		return data.every(
			(c) => c && typeof c.title === "string" && Array.isArray(c.products)
		);
	};

	useEffect(() => {
		let aborted = false;
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), fetchTimeout);

		async function load() {
			try {
				const res = await fetch(apiEndpoint, { signal: controller.signal });
				if (!res.ok) throw new Error(`status ${res.status}`);
				const json = await res.json();

				if (aborted) return;

				if (isValidCategories(json)) {
					setCategories(json);
					setIsUsingFallback(false);
				} else {
					console.warn(
						"Fetched categories have unexpected shape — using fallback."
					);
				}
			} catch (err) {
				if (err.name === "AbortError") {
					console.warn("Categories fetch aborted/timed out — using fallback.");
				} else {
					console.warn("Could not fetch categories, using fallback. ", err);
				}
			} finally {
				clearTimeout(timeoutId);
			}
		}

		load();

		return () => {
			aborted = true;
			controller.abort();
			clearTimeout(timeoutId);
		};
	}, [apiEndpoint, fetchTimeout]);

/*	const renderStars = (rating) =>
		Array.from({ length: 5 }).map((_, i) => (
			<Star
				key={i}
				size={16}
				fill={i < Math.floor(rating) ? "#FBBF24" : "none"}
				stroke="#FBBF24"
			/>
		));
*/
    return (
        <div className="min-h-screen bg-[#F7F8FA] text-[#22223B]">
            <div className="px-4 pt-2">
                {!isUsingFallback ? (
                    <p className="text-xs text-[#4EA8DE]">Showing latest categories</p>
                ) : (
                    <p className="text-xs text-[#FFB4A2]">
                        Showing local categories (offline/fallback)
                    </p>
                )}
            </div>

            <main className="space-y-10 p-4 px-0 max-w-5xl mx-auto">
                {categories.map((category, idx) => {
                    // Assign pastel backgrounds for each category
                    const pastelBg = [
						"bg-productbg"
                      //  "bg-[#E3F2FD]", // light blue
                      //  "bg-[#FFF9C4]", // light yellow
                      //  "bg-[#FFE0B2]", // light orange
                      //  "bg-[#F8BBD0]", // light pink
                    ];
                    
                    const bgClass = pastelBg[idx % pastelBg.length];
                    
                    return (
                        <section
                            key={idx}
                            className={`rounded-2xl  ${bgClass} px-0 py-2 space-y-4 transition hover:scale-[1.01] mb-2`}
                        >
                            <h2 className="text-2xl font-semibold tracking-wide mb-0 ml-3 text-hea">
                                {category.title}
                            </h2>
                            <div className="flex overflow-x-auto space-x-0 pb-2 scrollbar-hide">
                                {category.products.map((product, pIdx) => (
                                    <div
                                        key={pIdx}
                                        className={`min-w-[200px] rounded-xl hover:scale-[1.02] transition flex-shrink-0 p-3 ${bgClass}`}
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
                                                {/* {renderStars(product.rating)} */<Star fill="white" stroke="white" size={15}/>}
                                                <span className="text-sm text-white font-semibold ">
                                                    {product.rating}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </main>
        </div>
    );
}
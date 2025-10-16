"use client";
import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import ProductGrid from "../ui/product/product-grid";

const PRODUCTS = [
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

export default function Results({
    apiEndpoint = process.env.NEXT_PUBLIC_PRODUCTS_API || "/api/products",
    fetchTimeout = 5000, // ms
}) {
    const [products, setProducts] = useState(PRODUCTS);
    const [isUsingFallback, setIsUsingFallback] = useState(true);

    const isValidProducts = (data) => {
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

                if (isValidProducts(json)) {
                    setProducts(json);
                    setIsUsingFallback(false);
                } else {
                    console.warn(
                        "Fetched products have unexpected shape — using fallback."
                    );
                }
            } catch (err) {
                if (err.name === "AbortError") {
                    console.warn("Products fetch aborted/timed out — using fallback.");
                } else {
                    console.warn("Could not fetch products, using fallback. ", err);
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


    return (
        <div className="min-h-screen bg-[#F7F8FA] text-[#22223B]">
            <div className="px-4 pt-2">
                {!isUsingFallback ? (
                    <p className="text-xs text-[#4EA8DE]">Showing latest products</p>
                ) : (
                    <p className="text-xs text-[#FFB4A2]">
                        Showing local products (offline/fallback)
                    </p>
                )}
            </div>

            <main >
                {products.map((products, idx) => {
                
                    return (
                        <section
                            key={idx}
                            className={`rounded-2xl  bg-productbg px-0 py-2 space-y-4 transition mb-2`}
                        >
                            <h2 className="text-2xl font-semibold tracking-wide mb-0 ml-3 text-hea">
                                {products.title}
                            </h2>
                            <div >
                                <ProductGrid products={products.products}/>
                            </div>
                        </section>
                    );
                })}
            </main>
        </div>
    );
}
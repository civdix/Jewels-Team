"use client";
import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import CustomNavbar from "@/components/layout/bars/navbar/custom/custom-navbar";

const initialWishlist = [
  {
    id: 1,
    name: "Lavender Scented Candle",
    price: 299,
    oldPrice: 399,
    img: "https://i.pinimg.com/1200x/8f/d0/d2/8fd0d21fa5924bef1a7b6bb0a20ee1d0.jpg",
  },
  {
    id: 2,
    name: "Rose Bouquet Candle",
    price: 499,
    oldPrice: 699,
    img: "https://i.pinimg.com/736x/2b/c7/8f/2bc78f536f413702b4b1c00e26fa1e14.jpg",
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    alert(item.name + " added to cart ✅");
  };

  return (
    <>
    <CustomNavbar customText={"Favourites"}/>
    <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl">
        {/* <h1 className="text-2xl font-bold text-gray-800 mb-8 text-center">My Wishlist</h1> */}

        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20">
            <Heart size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500 mb-2">Your wishlist is empty</p>
            <button className="px-6 py-3 bg-gray-900 text-white rounded-xl shadow hover:bg-gray-800 transition">
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition p-4 flex flex-col"
              >
                <div className="relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:bg-gray-100"
                  >
                    <Heart size={18} className="text-red-500" fill="red" />
                  </button>
                </div>

                <div className="flex-1 flex flex-col justify-between mt-4">
                  <div>
                    <h2 className="font-medium text-gray-800 mb-1">{item.name}</h2>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-gray-900">₹{item.price}</span>
                      <span className="line-through text-sm text-gray-400">₹{item.oldPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition"
                  >
                    <ShoppingCart size={16} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}

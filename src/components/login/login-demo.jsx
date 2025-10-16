"use client";
import React, { useState, useEffect } from "react";

export default function LoginDemoPage() {
  const [bgScale, setBgScale] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scale = Math.max(0.9, 1 - scrollY / 1000);
      setBgScale(scale);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col md:flex-row overflow-x-hidden">
      {/* Large screen left image */}
      <div
        className="hidden md:flex md:w-1/2 items-center justify-center p-8 transition-transform duration-300"
        style={{
          transform: `scale(${bgScale})`,
          //backgroundImage: "url('https://i.pinimg.com/1200x/6e/0f/79/6e0f793493ef2bb708d9ff316b033eb8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <img
          src="https://i.pinimg.com/1200x/6e/0f/79/6e0f793493ef2bb708d9ff316b033eb8.jpg"
          alt="Candle ambiance"
          className="rounded-lg shadow-lg object-cover w-full h-full pointer-events-none"
        />
      </div>

      {/* Small screen background */}
      
      <div
        className="md:hidden  absolute inset-0 min-h-screen transition-transform duration-300 "
        style={{
          transform: `scale(${bgScale})`,
          //backgroundImage: "url('https://i.pinimg.com/1200x/6e/0f/79/6e0f793493ef2bb708d9ff316b033eb8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: -10,
        }}
      >
        <img
          src="https://i.pinimg.com/1200x/6e/0f/79/6e0f793493ef2bb708d9ff316b033eb8.jpg"
          alt="Candle ambiance"
          className="rounded-lg shadow-lg  object-cover w-full h-full pointer-events-none"
        />
      </div>

      {/* Content */}
      <div className=" flex-1 flex items-center justify-center p-8 relative z-10 bg-white/90 md:bg-white opacity-90">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Welcome Back
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Sign in to continue your candle journey
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-cta text-white font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition-colors"
            >
              Login
            </button>
          </form>

          <div className="mt-6 flex justify-between text-sm text-gray-500">
            <a href="/signup" className="hover:text-yellow-400">
              Create Account
            </a>
            <a href="/forgot-password" className="hover:text-yellow-400">
              Forgot Password?
            </a>
          </div>

          <div className="mt-6 text-center text-gray-400">or</div>

          <div className="mt-4 flex space-x-4">
            <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100 transition">
              Login with Google
            </button>
            <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100 transition">
              Login with Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

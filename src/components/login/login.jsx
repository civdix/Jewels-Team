import Image from "next/image";
import React from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side: image/hero */}
      <div className="md:w-1/2 bg-gradient-to-b from-cta to-white flex items-center justify-center p-8">
        <Image
          src="/image/login-hero.png"
          width={500}
          height={500}
          alt="Candle ambiance"
          className="rounded-lg shadow-lg object-cover w-full h-full"
        />
      </div>

      {/* Right side: login form */}
      <div className="md:w-1/2 flex items-center justify-center p-8 bg-white">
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

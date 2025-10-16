"use client";
import React, { useState } from 'react';
import Traditional from '@/components/category/traditional/traditional';
import Precious from '@/components/category/precious/precious';

export default function JewelryCategoryToggle() {
  const [activeCategory, setActiveCategory] = useState('precious-metals');

  return (
    <div>
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="relative bg-gradient-to-r from-amber-50 to-slate-100 rounded-full p-1.5 border-2 border-amber-200 shadow-sm">
        <div className="grid grid-cols-2 relative">
          {/* Sliding background */}
          <div
            className={`absolute top-0 bottom-0 w-1/2 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${
              activeCategory === 'traditional' ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
          
          {/* Precious Metals Button */}
          <button
            onClick={() => setActiveCategory('precious-metals')}
            className={`relative z-10 flex items-center justify-center gap-2 py-3 px-6 rounded-full transition-colors duration-300 ${
              activeCategory === 'precious-metals'
                ? 'text-gray-900 font-semibold'
                : 'text-gray-500 font-medium hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">✨</span>
            <span className="text-base">Precious Metals Jewelry</span>
          </button>

          {/* Traditional Jewelry Button */}
          <button
            onClick={() => setActiveCategory('traditional')}
            className={`relative z-10 flex items-center justify-center gap-2 py-3 px-6 rounded-full transition-colors duration-300 ${
              activeCategory === 'traditional'
                ? 'text-gray-900 font-semibold'
                : 'text-gray-500 font-medium hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">💎</span>
            <span className="text-base">Traditional & Stone Jewelry</span>
          </button>
        </div>
      </div>
      
    </div>

      {
        activeCategory === 'traditional' ? <Traditional /> : <Precious />
      }

    </div>
  );
}
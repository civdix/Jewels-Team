"use client"
import React, { useState } from 'react';
import Link from 'next/link';

export default function JewelryNavigation() {
  const [hoveredTab, setHoveredTab] = useState(null);
  const [closeTimer, setCloseTimer] = useState(null);

  const clearCloseTimer = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      setCloseTimer(null);
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    const timer = setTimeout(() => setHoveredTab(null), 150);
    setCloseTimer(timer);
  };

  const mainNavItems = [
    'Gifts',
    'Jewelry',
    'Women\'s',
    "Men's"
  ];

  const dropdownContent = {
    'Gifts': {
      sections: [
        {
          title: 'Gift Collections',
          links: [
            'Gifts For Her',
            'Gifts For Him',
            'Anniversary Gifts',
            'Birthday Gifts',
            'Holiday Gifts',
            'Shop All Gifts'
          ]
        },
        {
          title: 'By Price',
          links: [
            'Under ₹32,000',
            'Under ₹64,000',
            'Under ₹3,20,000'
          ]
        }
      ]
    },
    'Jewelry': {
      sections: [
        {
          title: 'Shop By Category',
          links: [
            'Necklaces & Pendants',
            'Earrings',
            'Bracelets',
            'Rings',
            'Fine Jewelry',
            'Shop All Jewelry'
          ]
        },
        {
          title: 'Collections',
          links: [
            'New Arrivals',
            'Bestsellers',
            'Designer Collections'
          ]
        }
      ]
    },
    'Women\'s': {
      sections: [
        {
          title: 'Women\'s Jewelry',
          links: [
            'Women\'s Rings',
            'Women\'s Bracelets',
            'Women\'s Necklaces',
            'Women\'s Earrings',
            'Shop All Women\'s Jewelry'
          ]
        },
        {
          title: 'Women\'s Accessories',
          links: [
            'Watches',
            // 'Leather Goods',
            'Jewelry Boxes'
          ]
        },
         {
          title: 'Women\'s Shadi Special',
          links: [
            // 'Leather Goods',
            'Click here'
          ]
        }
      ]
    },
    "Men's": {
      sections: [
        {
          title: "Men's Jewelry",
          links: [
            "Men's Rings",
            "Men's Bracelets",
            "Men's Necklaces",
            "Men's Cufflinks",
            "Shop All Men's Jewelry"
          ]
        },
        {
          title: "Men's Accessories",
          links: [
            'Watches',
            // 'Leather Goods',
            'Money Clips'
          ]
        }
      ]
    }
  };

  return (
    <div className="w-full bg-white">
      <nav className="max-w-7xl mx-auto px-4 py-6 relative">
        <ul className="flex items-center justify-center gap-12">
          {mainNavItems.map((item) => (
            <li 
              key={item} 
              className="relative"
              onMouseEnter={() => {
                clearCloseTimer();
                setHoveredTab(item);
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                className={`text-base font-normal transition-colors hover:text-gray-600 ${
                  hoveredTab === item
                    ? 'text-black font-medium border-b-2 border-black pb-1'
                    : 'text-gray-800'
                }`}
              >
                {item}
              </button>
            </li>
          ))}

          <li>
            <Link
              href="/virtual-try-on"
              className="text-base font-semibold text-black border border-black px-4 py-2 rounded-full hover:bg-black hover:text-white transition-colors"
            >
              Virtual Try On
            </Link>
          </li>
        </ul>

        {hoveredTab && dropdownContent[hoveredTab] && (
          <div 
            className="absolute left-0 right-0 top-full mt-0 bg-white shadow-lg z-50 border-t border-gray-200"
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
          >
            <div className="max-w-4xl mx-auto px-4 py-8">
              <div className="grid grid-cols-2 gap-16">
                {dropdownContent[hoveredTab].sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-semibold text-black mb-4">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <a
                            href="#"
                            className="text-gray-600 hover:text-gray-900 transition-colors text-sm block"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
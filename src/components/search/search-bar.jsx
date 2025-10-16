"use client";
import React, { useEffect, useRef } from 'react'
import { CiSearch } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
//import { Search } from "lucide-react";

export default function SearchBar({ setIsSearchBarVisible}) {
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsSearchBarVisible && setIsSearchBarVisible(false);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") {
        setIsSearchBarVisible && setIsSearchBarVisible(false);
      }
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [setIsSearchBarVisible]);

  return (
    <div 
        ref={containerRef} 
        className={`flex items-center justify-center absolute left-0 w-[100vw] `}>
      <div className="flex items-center justify-between w-full  bg-white  px-4 py-2 border border-gray-300 shadow-md ">
        <CiSearch size={"1.5rem"} className=" text-gray-700 items-center md:m-4 lg:m-6" />
        <input
          type='text'
          placeholder='Search products, categories...'
          className='w-full p-2 rounded-0  focus:outline-none  font-light '
          autoFocus
        />
        <RxCross1
          onClick={() => setIsSearchBarVisible && setIsSearchBarVisible(false)}
          size={"1.3rem"}
          className=" text-gray-700 items-center md:m-4 lg:m-6"
        />
      </div>
    </div>
  )
};









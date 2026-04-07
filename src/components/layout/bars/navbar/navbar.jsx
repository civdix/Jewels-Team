"use client";

import React, { useLayoutEffect } from "react";
import SideBar from "../sidebar/sidebar";
import HokoLogo from "./hoko-logo";
import { CiSearch } from "react-icons/ci";
import { TbShoppingBag } from "react-icons/tb";
import { HiOutlineHeart } from "react-icons/hi";
import SearchBar from "@/components/search/search-bar";
import { useRouter } from "nextjs-toploader/app";



function NavBar() {
  const bag = [];
  const router = useRouter();
  const [isSearchBarVisible, setIsSearchBarVisible] = React.useState(false);
  const [offset, setOffset] = React.useState(0);
 // const [onAnimationStart, setOnAnimationStart] = React.useState(false);
  const navbarRef = React.useRef(null);

  useLayoutEffect(() => {
  if (navbarRef.current) {
    const { offsetWidth, offsetHeight } = navbarRef.current;
    setOffset(offsetHeight);
    console.log('Width:', offsetWidth, 'Height:', offsetHeight);
    // You can also store these in state if needed
  }
}, []);

  return (
    <div 
    ref={navbarRef}
    className={`relative`}
    >
    <div className="flex flex-row place-content-between items-center px-2">
      <div className="flex flex-row gap-2">
        <SideBar />
        <div 
          onClick={() => setIsSearchBarVisible(!isSearchBarVisible)} 
          className="cursor-pointer ">

          <CiSearch size={"1.5rem"} className=" text-black" />
        </div>
      </div>

      <div className="brand-text text-5xl" onClick={()=>{
        window.location.href='/'
      }}>Jewels</div>

      <div className="flex flex-row place-content-end items-center gap-2">
        <HiOutlineHeart
          size={"1.5rem"}
          strokeWidth={1.25}
          className="text-darkBlue"
        />
        <div>
          <div className="flex flex-col relative items-center justify-center">
            <TbShoppingBag
            onClick={() => router.push('/bag')}
              strokeWidth={1.25}
              size="1.5rem"
              className="text-darkBlue"
            />
            {bag?.length > 0 && (
              <p className="text-white bg-black rounded-full text-xs h-4 w-4 flex flex-row justify-center items-center font-medium absolute -bottom-2 -right-2">
                {bag?.length}
              </p>
            )}
          </div>
        </div>
      </div>
    </div >
          {isSearchBarVisible &&  <SearchBar 
          className="slide-up slide-down"
          setIsSearchBarVisible={setIsSearchBarVisible}/>}
    </div>
  );
}

export default NavBar;

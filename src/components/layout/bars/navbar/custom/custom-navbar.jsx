"use client";
import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

const CustomNavbar = ({ customText }) => {
    const router = useRouter();
  
    return (
      <div className="flex flex-row bg-white text-dark-gray-color gap-4 items-center text-lg px-2 py-4 shadow-sm rounded-b-lg">
        <FiArrowLeft onClick={() => router.back()} size={"1.5rem"} />
        {customText}
      </div>
    );
  };

  export default CustomNavbar;
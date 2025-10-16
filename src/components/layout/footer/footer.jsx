"use client";
import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { FiMinus, FiPlus } from "react-icons/fi";
import { SlSocialFacebook, SlSocialInstagram } from "react-icons/sl";

function Footer() {
  const [showShop, setShowShop] = useState(false);
  const [showCustomerCare, setShowCustomerCare] = useState(false);
  const [showKnowUs, setShowKnowUs] = useState(false);

  return (
    <div className="min-h-96 mt-8 pb-20 border-t border-cta bg-peach text-cta p-4 w-full flex flex-col gap-4">
      <div className="text-xl font-mono text-center">
        @thejewels
      </div>
      <div className="font-mono text-center">
        Follow us on social media
      </div>
      <div className="flex flex-row gap-4 justify-center lg:gap-10 text-cta">
        <div className="p-2 bg-white rounded-xl text-cta border-cta border">
          <SlSocialFacebook size={20} />
        </div>
        <div className="p-2 bg-white rounded-xl text-cta border border-cta">
        <SlSocialInstagram size={20} />
        </div>
        <div className="p-2 bg-white rounded-xl text-cta border border-cta">
        <FaWhatsapp size={20} />
        </div>
      </div>

      <div className="flex flex-col text-cta">
        <div
          onClick={() => setShowShop(!showShop)}
          className={` flex flex-row place-content-between gap-2 w-full py-2 text-sm items-center `}
        >
          <p>SHOP</p>
          {showShop ? (
            <FiMinus size={"1.5rem"} className="" />
          ) : (
            <FiPlus size={"1.5rem"} className="" />
          )}
        </div>
        {showShop && (
          <div className="flex flex-col gap-2">
            <div>Ethnic Wear</div>
            <div>Wedding Wear</div>
            <div>Daily Wear</div>
            <div>Party Wear</div>
          </div>
        )}
        <div
          onClick={() => setShowCustomerCare(!showCustomerCare)}
          className={` flex flex-row place-content-between gap-2  w-full py-2 text-sm items-center `}
        >
          <p>CUSTOMER CARE</p>
          {showCustomerCare ? (
            <FiMinus size={"1.5rem"} className="" />
          ) : (
            <FiPlus size={"1.5rem"} className="" />
          )}
        </div>
        {showCustomerCare && (
          <div className="flex flex-col gap-2 text-grayColor">
            <div>Track My Order</div>
            <div>Shipping and Exhange</div>
            <div>Terms of use </div>
            <div>Contact us</div>
          </div>
        )}
        <div
          onClick={() => setShowKnowUs(!showKnowUs)}
          className={` flex flex-row place-content-between gap-2  w-full py-2 text-sm items-center `}
        >
          <p>KNOW US</p>
          {showKnowUs ? (
            <FiMinus size={"1.5rem"} className="" />
          ) : (
            <FiPlus size={"1.5rem"} className="" />
          )}
        </div>
        {showKnowUs && (
          <div className="flex flex-col gap-2 text-grayColor">
            <div>About us</div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <p className="py-2 text-md text-center font-medium">NEWSLETTER</p>
          <div className="text-xs text-center">
            Subscribe to get notified about product launches special offers and
            company news.
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="bg-white border border-cta p-2 px-4 focus:ring-0  
            placeholder-cta rounded-md
            focus:outline-none"
          />
          <button className="bg-cta text-white px-4 rounded-md py-2">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}

export default Footer;

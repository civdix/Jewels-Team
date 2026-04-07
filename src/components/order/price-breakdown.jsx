"use client";

import { useSelector } from "react-redux";

export default function PriceDetails() {
  const paymentMode = useSelector((state) => state.bag?.paymentMode);
  const details = useSelector((state) => state.bag?.priceDetails) || {};

  const subTotal = Number(details.subTotal || 0);
  const discount = Number(details.discount || 0);
  const shipping = Number(details.shipping || 0);
  const codCharges = paymentMode === "COD" ? 79 : 0;
  const total = subTotal - discount + shipping + codCharges;

  return (
    <div className="bg-white w-full p-4 lg:max-w-sm h-fit">
      <h3 className="text-base font-semibold mb-3">Price Details</h3>

      <div className="space-y-2 text-sm text-gray-700">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>₹{subTotal}</span>
        </div>

        <div className="flex items-center justify-between">
          <span>Discount</span>
          <span>-₹{discount}</span>
        </div>

        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span>₹{shipping}</span>
        </div>

        <div className="flex items-center justify-between">
          <span>COD Charges</span>
          <span>₹{codCharges}</span>
        </div>

        <div className="border-t pt-2 mt-2 flex items-center justify-between font-semibold text-black">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </div>
  );
}

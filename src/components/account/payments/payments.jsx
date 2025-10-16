"use client";
import CustomNavbar from "@/components/layout/bars/navbar/custom/custom-navbar";
import { useState } from "react";

export default function PaymentsPage() {
  const [method, setMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({ number: "", expiry: "", cvv: "" });
  const [upiId, setUpiId] = useState("");

  const subtotal = 899;
  const shipping = 50;
  const total = subtotal + shipping;

  const handlePay = () => {
    if (method === "card" && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
      alert("Please fill in all card details.");
      return;
    }
    if (method === "upi" && !upiId) {
      alert("Please enter your UPI ID.");
      return;
    }
    alert("Payment Successful ✅");
  };

  return (
    <div>
      <CustomNavbar  customText={"Payments"}/>
    <div className="min-h-screen bg-gradient-to-br bg-peach flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-3xl p-8 space-y-8">
        <h1 className="text-2xl font-bold text-gray-800 text-center">Secure Payment</h1>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 shadow-inner">
          <h2 className="text-lg font-semibold mb-3">Order Summary</h2>
          <div className="flex justify-between text-gray-600 mb-1">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-1">
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-800 text-lg mt-2">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Choose Payment Method</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setMethod("card")}
              className={`p-4 rounded-xl border-2 transition ${method === "card" ? "border-pink-400 bg-pink-50" : "border-gray-200 bg-white"}`}
            >
              💳 Card
            </button>
            <button
              onClick={() => setMethod("upi")}
              className={`p-4 rounded-xl border-2 transition ${method === "upi" ? "border-pink-400 bg-pink-50" : "border-gray-200 bg-white"}`}
            >
              📱 UPI
            </button>
            <button
              onClick={() => setMethod("wallet")}
              className={`p-4 rounded-xl border-2 transition ${method === "wallet" ? "border-pink-400 bg-pink-50" : "border-gray-200 bg-white"}`}
            >
              👜 Wallet
            </button>
            <button
              onClick={() => setMethod("cod")}
              className={`p-4 rounded-xl border-2 transition ${method === "cod" ? "border-pink-400 bg-pink-50" : "border-gray-200 bg-white"}`}
            >
              🚚 Cash on Delivery
            </button>
          </div>
        </div>

        {/* Payment Forms */}
        {method === "card" && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Card Number"
              maxLength={16}
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="MM/YY"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400"
              />
              <input
                type="password"
                placeholder="CVV"
                maxLength={3}
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>
        )}

        {method === "upi" && (
          <div>
            <input
              type="text"
              placeholder="Enter your UPI ID (e.g., name@upi)"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400"
            />
          </div>
        )}

        {method === "wallet" && (
          <p className="text-gray-600">Pay using your saved wallet (Paytm, PhonePe, AmazonPay, etc.).</p>
        )}

        {method === "cod" && (
          <p className="text-gray-600">You can pay in cash when your gift is delivered.</p>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePay}
          className="w-full py-4 bg-gradient-to-r bg-green-400 font-semibold text-white rounded-xl shadow hover:opacity-90 transition"
        >
          Pay ₹{total}
        </button>
      </div>
    </div>
    </div>
  );
}

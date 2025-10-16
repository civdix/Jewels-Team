"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, Truck, XCircle } from "lucide-react";

const ordersData = [
  {
    id: "ORD12345",
    product: {
      name: "Rose Bouquet Candle",
      img: "https://i.pinimg.com/736x/2b/c7/8f/2bc78f536f413702b4b1c00e26fa1e14.jpg",
      price: 599,
      qty: 1,
    },
    status: "Shipped",
    deliveryDate: "2025-09-12",
    address: "123, MG Road, Lucknow, India",
  },
  {
    id: "ORD67890",
    product: {
      name: "Vanilla Jar Candle",
      img: "https://i.pinimg.com/1200x/8f/d0/d2/8fd0d21fa5924bef1a7b6bb0a20ee1d0.jpg",
      price: 349,
      qty: 2,
    },
    status: "Delivered",
    deliveryDate: "2025-09-05",
    address: "456, Park Street, Delhi, India",
  },
];

export default function OrdersPage() {
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const cancelOrder = (id) => {
    alert("Order " + id + " has been canceled.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-peach  p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-6">

        {ordersData.map((order) => (
          <div
            key={order.id}
            className="mb-4 border border-gray-200 rounded-2xl shadow-sm overflow-hidden bg-white"
          >
            {/* Order Summary */}
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition" onClick={() => toggleExpand(order.id)}>
              <div className="flex items-center space-x-4">
                <img
                  src={order.product.img}
                  alt={order.product.name}
                  className="w-20 h-20 object-cover rounded-xl"
                />
                <div>
                  <h2 className="font-semibold text-lg">{order.product.name}</h2>
                  <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-700 font-medium">₹{order.product.price} x {order.product.qty}</p>
                  <span
                    className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Shipped"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
              {expanded === order.id ? <ChevronUp /> : <ChevronDown />}
            </div>

            {/* Order Details */}
            {expanded === order.id && (
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-700 mb-2"><span className="font-semibold">Delivery Date:</span> {order.deliveryDate}</p>
                <p className="text-sm text-gray-700 mb-4"><span className="font-semibold">Address:</span> {order.address}</p>

                <div className="flex space-x-3">
                  {order.status !== "Delivered" && (
                    <button
                      onClick={() => cancelOrder(order.id)}
                      className="flex items-center px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-xl shadow hover:bg-red-600 transition"
                    >
                      <XCircle size={16} className="mr-1" /> Cancel Order
                    </button>
                  )}

                  <button
                    className="flex items-center px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-xl shadow hover:bg-blue-600 transition"
                  >
                    <Truck size={16} className="mr-1" /> Track Order
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

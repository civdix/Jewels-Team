import Link from "next/link";

export default function OrderDetails({ response }) {
  const isSuccess = Boolean(response?.success);
  const orderId = response?.orderId;
  const message = response?.message || (isSuccess ? "Order placed successfully." : "Unable to validate payment.");

  return (
    <div className="min-h-[70vh] w-full bg-lightBackground flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-sm border p-6 w-full max-w-lg">
        <h1 className="text-xl font-semibold mb-2">Payment Details</h1>
        <p className={isSuccess ? "text-green-700" : "text-red-600"}>{message}</p>

        {orderId && (
          <p className="mt-3 text-sm text-gray-700">
            Order ID: <span className="font-medium">{orderId}</span>
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-black text-white px-4 py-2 text-sm"
          >
            Continue Shopping
          </Link>
          <Link
            href="/account/orders"
            className="inline-flex items-center justify-center rounded-md border border-black px-4 py-2 text-sm"
          >
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/");
    return null;
  }

  const { cartItems = [], totalAmount = 0, paymentId = "" } = state;

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white">
    <div className="min-h-screen  flex flex-col items-center justify-center mt-10  px-6 py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl w-full  text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Payment Successful!
        </h1>
        <p className="text-gray-700 mb-6">
          Payment ID: <span className="font-semibold">{paymentId}</span>
        </p>

        {/* Order Summary */}
        <div className="text-left border-t pt-4 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">🧾 Order Summary</h2>

          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-md object-cover border"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-600">
                    ₹{item.price.slice(1)} × {item.quantity}
                  </p>
                </div>
              </div>
              <p className="font-semibold text-gray-900">
                ₹{(parseFloat(item.price.slice(1)) * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg text-gray-900 pt-4">
            <span>Total Amount:</span>
            <span>₹{totalAmount.toFixed(2)}</span>
          </div>

          <div className="mt-4 p-3 bg-green-100 rounded-lg text-green-700">
            <p>🚚 Estimated Delivery: <b>3–5 business days</b></p>
          </div>
        </div>

        <Link
          to="/"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
    </section>
  );
};

export default PaymentSuccess;

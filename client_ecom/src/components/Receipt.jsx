import React from "react";
import { Link } from "react-router-dom";

export default function Receipt({ form, total }) {
  if (!form) return <p>Loading receipt...</p>;

  return (
    <div className="max-w-md mx-auto mt-12 bg-white rounded-lg shadow-lg p-6 text-center">
      <h2 className="text-2xl font-bold text-green-600 mb-2">Order Successful 🎉</h2>
      <p className="text-gray-600 mb-4">Thank you for your purchase!</p>

      <div className="text-left space-y-2 border-t pt-4">
        <p>
          <span className="font-semibold">Order ID:</span> #{form.orderId}
        </p>
        <p>
          <span className="font-semibold">Name:</span> {form.name}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {form.email}
        </p>
        <p>
          <span className="font-semibold">Address:</span> {form.address}
        </p>
        <p className="font-semibold text-lg mt-2">Total: ₹{form.total || total || "0.00"}</p>
      </div>

      <Link to="/" className="btn-primary mt-6 inline-block">
        Back to Home
      </Link>
    </div>
  );
}

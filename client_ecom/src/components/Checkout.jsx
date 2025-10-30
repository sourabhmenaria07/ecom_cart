import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import Receipt from "./Receipt";
import { api } from "../utlis/api.js"; // import your API helper

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const [showReceipt, setShowReceipt] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });
  const total = cart?.total || "0.00";
  const [receiptData, setReceiptData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      // send checkout data to backend
      const response = await api.checkout(form.name, form.email, cart.items);
      setReceiptData({
        ...form,
        total,
        orderId: response.orderId || Math.floor(Math.random() * 1000000),
      });

      clearCart();
      setShowReceipt(true);
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (showReceipt) return <Receipt form={receiptData} total={total} />;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Checkout</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="input-field"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="input-field"
        />

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="input-field h-28"
        ></textarea>

        <div className="flex justify-between items-center mt-6">
          <h3 className="text-xl font-semibold">Total: ₹{total}</h3>
          <button type="submit" className="btn-primary" disabled={loading || cart.items.length === 0}>
            {loading ? "Processing..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}

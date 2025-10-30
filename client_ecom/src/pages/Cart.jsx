import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, removeFromCart, clearCart, total } = useContext(CartContext);

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty 🛒</h2>
        <a href="/" className="btn-primary">
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="space-y-4">
        {cart.items.map((item) => (
          <div key={item._id} className="flex justify-between items-center border p-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>
              </div>
            </div>

            <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6 border-t pt-4">
        <h2 className="text-xl font-semibold">Total: ₹{total}</h2>
        <div className="flex gap-2">
          <button onClick={clearCart} className="btn-secondary">
            Clear Cart
          </button>
          <button className="btn-primary">Checkout</button>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

const Cart = ({ setView }) => {
  const navigate = useNavigate();
  const { cart = { items: [], total: "0.00" }, updateQuantity, removeFromCart, clearCart } = useCart();

  const items = Array.isArray(cart.items) ? cart.items : [];

  if (items.length === 0) {
    return (
      <div className="py-12 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-4">Shopping Cart</h2>
        <p className="text-gray-600 mb-6">Your cart is empty</p>
        <a href="/" className="btn-primary">
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Shopping Cart</h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item._id} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
            <div className="w-20 h-20 shrink-0 mr-4 rounded overflow-hidden bg-gray-50">
              <img src={item.product?.image} alt={item.product?.name} className="object-cover w-full h-full" />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{item.product?.name}</div>
                  <div className="text-sm text-gray-600">₹{Number(item.product?.price || 0).toFixed(2)} each</div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-gray-500">Subtotal</div>
                  <div className="font-semibold">
                    ₹{(Number(item.product?.price || 0) * Number(item.quantity)).toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item._id, Number(item.quantity) - 1)}
                  className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center justify-center font-bold text-gray-700"
                >
                  -
                </button>

                <div className="px-3 py-1 border rounded text-sm">{item.quantity}</div>

                <button
                  onClick={() => updateQuantity(item._id, Number(item.quantity) + 1)}
                  className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center justify-center font-bold text-gray-700"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-600 hover:text-red-800 text-sm font-medium ml-4"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="text-lg">
          <div className="text-sm text-gray-500">Total:</div>
          <div className="font-bold text-2xl">₹{Number(cart.total).toFixed(2)}</div>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <button onClick={clearCart} className="btn-secondary">
            Clear Cart
          </button>
          <a href="/" className="btn-secondary w-full sm:w-auto py-3">
            Continue Shopping
          </a>

          <button onClick={() => navigate("/checkout")} className="btn-primary w-full sm:w-auto py-3 font-semibold">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

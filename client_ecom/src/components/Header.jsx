import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart } = useCart();

  return (
    <header className="bg-amber-100 shadow-md py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-2xl font-bold text-primary-600">
          Ecom
        </Link>

        <nav className="flex gap-6 text-gray-700">
          <Link to="/" className="hover:text-primary-600 text-xl transition-colors">
            Home
          </Link>
          <Link to="/checkout" className="hover:text-primary-600 text-xl transition-colors">
            Checkout
          </Link>
        </nav>

        <Link to="/cart" className="relative btn-secondary flex items-center gap-2 px-5 py-3 rounded-lg">
          <span>Cart</span>
          <span className="bg-primary-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
            {cart.length}
          </span>
        </Link>
      </div>
    </header>
  );
}

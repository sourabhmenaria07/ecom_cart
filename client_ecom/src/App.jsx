import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";

import Checkout from "./components/Checkout.jsx";
import Cart from "./components/Cart.jsx";
import Receipt from "./components/Receipt.jsx";

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Header />
        <main className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/receipt" element={<Receipt />} />
          </Routes>
        </main>
      </Router>
    </CartProvider>
  );
}

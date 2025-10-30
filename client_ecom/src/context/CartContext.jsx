import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../utlis/api.js";

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: "0.00", cartId: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCart = async () => {
    try {
      const data = await api.getCart();

      setCart({
        items: Array.isArray(data.items) ? data.items : [],
        total: typeof data.total === "number" || typeof data.total === "string" ? data.total : "0.00",
        cartId: data.cartId || null,
      });
    } catch (err) {
      console.error("Failed to fetch cart:", err);
      setCart({ items: [], total: "0.00", cartId: null });
      setError(err.message || "Unable to fetch cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, quantity = 1) => {
    setLoading(true);
    setError("");
    try {
      await api.addToCart(productId, quantity);
      await fetchCart();
      setError("Item added to cart!");

      setTimeout(() => setError(""), 1800);
    } catch (err) {
      console.error("Add to cart failed:", err);
      setError(err.message || "Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    setLoading(true);
    setError("");
    try {
      await api.updateCartItem(itemId, quantity);
      await fetchCart();
    } catch (err) {
      console.error("Update quantity failed:", err);
      setError(err.message || "Failed to update cart item");
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    setLoading(true);
    setError("");
    try {
      await api.removeFromCart(itemId);
      await fetchCart();
    } catch (err) {
      console.error("Remove from cart failed:", err);
      setError(err.message || "Failed to remove item");
    } finally {
      setLoading(false);
    }
  };

  const clearCart = () => {
    setCart({ items: [], total: "0.00", cartId: null });
  };

  const checkoutCart = async (customerName, customerEmail) => {
    setLoading(true);
    setError("");
    try {
      const response = await api.checkout(customerName, customerEmail, cart.items);

      setCart({ items: [], total: "0.00", cartId: null });
      setError("Checkout successful!");
      return response;
    } catch (err) {
      console.error("Checkout failed:", err);
      setError(err.message || "Failed to checkout");
      throw err;
    } finally {
      setLoading(false);
    }
  };
  const cartCount = (cart.items || []).reduce((sum, item) => {
    const qty = item?.quantity ? Number(item.quantity) : 0;
    return sum + qty;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        setError,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
        cartCount,
        checkoutCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

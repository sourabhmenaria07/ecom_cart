const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getSessionId = () => {
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
};

const fetchWithSession = async (url, options = {}) => {
  const sessionId = getSessionId();
  const headers = {
    "Content-Type": "application/json",
    "session-id": sessionId,
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Request failed");
  }

  return response.json();
};

export const api = {
  getProducts: () => fetchWithSession("/products"),

  getProduct: (id) => fetchWithSession(`/products/${id}`),

  getCart: () => fetchWithSession("/cart"),

  addToCart: (productId, quantity = 1) =>
    fetchWithSession("/cart", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    }),

  updateCartItem: (itemId, quantity) =>
    fetchWithSession(`/cart/${itemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    }),

  removeFromCart: (itemId) =>
    fetchWithSession(`/cart/${itemId}`, {
      method: "DELETE",
    }),

  checkout: (customerName, customerEmail, cartItems) =>
    fetchWithSession("/checkout", {
      method: "POST",
      body: JSON.stringify({ customerName, customerEmail, cartItems }),
    }),
};

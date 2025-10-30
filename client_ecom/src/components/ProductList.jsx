import React, { useState, useEffect } from "react";
import { api } from "../utlis/api.js";
import { useCart } from "../context/CartContext.jsx";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");
  const { addToCart, loading: cartLoading } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoadingProducts(true);
      setError("");
      try {
        const data = await api.getProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError(err.message || "Failed to load products");
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  if (loadingProducts) {
    return (
      <div className="py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="p-4 bg-white rounded shadow">
                  <div className="h-40 bg-gray-100 rounded mb-3" />
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8 max-w-4xl mx-auto text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 && <div className="col-span-full text-center text-gray-600">No products available.</div>}

        {products.map((product) => (
          <div key={product._id} className="card p-4 flex flex-col">
            <div className="h-44 w-full mb-3 rounded overflow-hidden bg-gray-50 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover h-full w-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
                }}
              />
            </div>

            <div className="flex-1">
              <h3 className="relative text-lg font-medium">
                {product.name}
                <span
                  className="absolute right-0 transform text-sm text-amber-700 cursor-pointer"
                  title={`Available stock: ${product.stock}`}
                >
                  ({product.stock})
                </span>
              </h3>
              <p className="text-sm text-gray-600 mt-1">{product.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">${Number(product.price).toFixed(2)}</div>
                {product.stock < 20 && product.stock > 0 && (
                  <div className="text-xs text-yellow-700 mt-1">Low Stock</div>
                )}
                {product.stock === 0 && <div className="text-xs text-red-600 mt-1">Out of Stock</div>}
              </div>

              <button
                onClick={() => addToCart(product._id)}
                disabled={cartLoading || product.stock === 0}
                className="btn-primary text-sm"
              >
                {product.stock === 0 ? "Out of Stock" : cartLoading ? "Adding..." : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

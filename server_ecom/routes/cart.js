import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();

const formatCartResponse = (cart) => {
  const items = cart.items.map((item) => ({
    _id: item._id,
    quantity: item.quantity,
    product: {
      _id: item.product._id,
      name: item.product.name,
      price: item.product.price,
      image: item.product.image,
    },
  }));

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return {
    items,
    total: total.toFixed(2),
    cartId: cart._id,
  };
};

router.get("/", async (req, res) => {
  try {
    const sessionId = req.headers["session-id"] || "default-session";

    let cart = await Cart.findOne({ sessionId }).populate("items.product");
    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
    }

    res.json(formatCartResponse(cart));
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch cart", message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const sessionId = req.headers["session-id"] || "default-session";

    if (!productId || quantity < 1) {
      return res.status(400).json({ error: "Invalid product ID or quantity" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    let cart = await Cart.findOne({ sessionId });
    if (!cart) {
      cart = await Cart.create({ sessionId, items: [] });
    }

    const existingItemIndex = cart.items.findIndex((item) => item.product.toString() === productId);

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    await cart.populate("items.product");

    res.json(formatCartResponse(cart));
  } catch (error) {
    res.status(500).json({ error: "Failed to add item to cart", message: error.message });
  }
});

router.put("/:itemId", async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const sessionId = req.headers["session-id"] || "default-session";

    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: "Invalid quantity" });
    }

    const cart = await Cart.findOne({ sessionId }).populate("items.product");
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate("items.product");

    res.json(formatCartResponse(cart));
  } catch (error) {
    res.status(500).json({ error: "Failed to update cart", message: error.message });
  }
});

router.delete("/:itemId", async (req, res) => {
  try {
    const { itemId } = req.params;
    const sessionId = req.headers["session-id"] || "default-session";

    const cart = await Cart.findOne({ sessionId }).populate("items.product");
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.items.pull(itemId);
    await cart.save();
    await cart.populate("items.product");

    res.json(formatCartResponse(cart));
  } catch (error) {
    res.status(500).json({ error: "Failed to remove item from cart", message: error.message });
  }
});

export default router;

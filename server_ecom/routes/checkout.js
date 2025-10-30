import express from "express";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { customerName, customerEmail, cartItems } = req.body;
    const sessionId = req.headers["session-id"] || "default-session";

    if (!customerName || !customerEmail || !cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: "Invalid checkout data" });
    }

    const total = cartItems.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);

    const orderItems = cartItems.map((item) => ({
      productId: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
    }));

    const order = await Order.create({
      customerName,
      customerEmail,
      items: orderItems,
      total,
    });

    await Cart.findOneAndUpdate({ sessionId }, { items: [] });

    const receipt = {
      orderId: order._id,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      items: order.items,
      total: order.total.toFixed(2),
      timestamp: order.createdAt,
      message: "Order placed successfully!",
    };

    res.json(receipt);
  } catch (error) {
    res.status(500).json({ error: "Failed to process checkout", message: error.message });
  }
});

router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders", message: error.message });
  }
});

export default router;

import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    description: "Premium sound quality with noise cancellation",
    stock: 50,
  },
  {
    name: "Smart Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    description: "Track your fitness and stay connected",
    stock: 30,
  },
  {
    name: "Laptop Backpack",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
    description: "Durable and spacious for all your gear",
    stock: 75,
  },
  {
    name: "Bluetooth Speaker",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300",
    description: "Portable with 12-hour battery life",
    stock: 40,
  },
  {
    name: "USB-C Cable",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300",
    description: "Fast charging and data transfer",
    stock: 200,
  },
  {
    name: "Wireless Mouse",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300",
    description: "Ergonomic design with precise tracking",
    stock: 60,
  },
  {
    name: "Phone Case",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=300",
    description: "Protective and stylish for your device",
    stock: 150,
  },
  {
    name: "Desk Lamp",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300",
    description: "Adjustable LED lighting for any workspace",
    stock: 45,
  },
  {
    name: "Water Bottle",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300",
    description: "Insulated stainless steel, keeps drinks cold",
    stock: 100,
  },
  {
    name: "Notebook Set",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=300",
    description: "Premium paper for all your notes",
    stock: 80,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Product.deleteMany({});
    console.log("Cleared existing products");

    await Product.insertMany(products);
    console.log("Database seeded successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();

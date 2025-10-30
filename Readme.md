# 🛍️ E-Com Cart Task

A simple shopping cart web app built using **React (frontend)** and **Node.js + MongoDB (backend)**.  
It lets users view products, add them to a cart, increase/decrease quantities, and place an order that shows a receipt at the end.

---

## 📸 Screenshots

> Make sure you keep these screenshots in the `public/` folder (you can rename if needed).

| Section              | Preview                                                              |
| -------------------- | -------------------------------------------------------------------- |
| 🏠 Product List Page | ![Product List](client_ecom\public\Screenshot 2025-10-30 160942.png) |
| 🛒 Cart Page         | ![Cart Page](public/Screenshot%202025-10-29%20001500.png)            |
| 💳 Checkout Page     | ![Checkout Page](public/checkout.png)                                |
| 🧾 Order Receipt     | ![Receipt Page](public/receipt.png)                                  |

--

## 🧩 What I Built

### 🖥️ Frontend (React + Tailwind CSS)

- Created a clean **product list UI** that shows image, name, price, description, stock number and Add to Cart.
- Built a **cart page** where users can:
  - Increase or decrease quantity
  - Remove any product
  - See total price update automatically.
- Made a **checkout page** with a simple form (name, email, address).
- After submitting, a **receipt page** shows the order summary and total — simulating a real checkout flow.

---

### ⚙️ Backend (Node.js + Express + MongoDB)

- Built **models** for `Product` and `Cart`:
  - Each product has name, description, price, image, and stock.
  - Cart stores items with product reference, quantity, and a unique session ID.
- Created **REST API routes**:
  - `/api/products` → Get all products
  - `/api/cart` → Get, add, update, or remove items
  - `/api/checkout` → Create an order and clear the cart.
- Every user gets a unique **session ID** (stored in localStorage) so their cart stays separate.

---

# 🚀 Project Setup Guide

## Clone the Project

````bash
git clone https://github.com/sourabhmenaria07/ecom_cart.git
cd ecom_cart

## Setup the Backend
```bash
cd server_ecom
npm install

## Create a .env file:
```bash
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce

## Start the server:]
```bash
npm run dev

## Setup the Frontend
```bash
cd ../client_ecom
npm install

## Create a .env file:
```bash
VITE_API_URL=http://localhost:5000/api

## Start the React app:
```bash
npm run dev


````

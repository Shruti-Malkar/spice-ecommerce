// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express(); // ✅ Create app FIRST

// Routes
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // Vite frontend
  credentials: true
}));

app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Spice E-commerce Backend is Running 🚀");
});

// Route Middlewares
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes); // ✅ Now correct position

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  dbName: "spice-ecommerce"
})
.then(() => console.log("MongoDB Connected to spice-ecommerce DB"))
.catch(err => console.log("MongoDB Error:", err));

// Start Server
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
});
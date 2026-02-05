const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const errorHandler = require("./src/middleware/errorHandler");
const seedDatabase = require("./src/utils/seedData");

// Import routes
const transactionRoutes = require("./src/routes/transactions");
const categoryRoutes = require("./src/routes/categories");
const accountRoutes = require("./src/routes/accounts");
const transferRoutes = require("./src/routes/transfers");
const dashboardRoutes = require("./src/routes/dashboard");

const app = express();
require("dotenv").config();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const MONGODB_URL = process.env.MONGODB_URL;
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("MongoDB connected successfully");
    // Seed default categories and accounts
    seedDatabase();
  })
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Money Manager API running",
    version: "1.0.0",
    endpoints: {
      transactions: "/api/transactions",
      categories: "/api/categories",
      accounts: "/api/accounts",
      transfers: "/api/transfers",
      dashboard: "/api/dashboard"
    }
  });
});

app.use("/api/transactions", transactionRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/transfers", transferRoutes);
app.use("/api/dashboard", dashboardRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});

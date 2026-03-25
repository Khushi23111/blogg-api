require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");

const app = express();

// DB connect
connectDB();

// Middleware
app.use(express.json());

// Routes
const userRoutes = require("./src/routes/userRoutes");
const blogRoutes = require("./src/routes/blogRoutes");

app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MongoDB Connected`);
  console.log(`Server running on port ${PORT}`);
});
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const todoRoutes = require("./routes/todoRoutes");
const userRoutes = require("./routes/userRoutes");

// ✅ Swagger Imports
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/todos", todoRoutes);
app.use("/api/users", userRoutes);

// ✅ Swagger Docs Route (Before listen)
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Connect Database
connectDB();

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

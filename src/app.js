const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const mongoose = require("mongoose");

const app = express();

// Parse JSON request bodies and reject malformed JSON through Express errors.
app.use(express.json({ limit: "10kb" }));

// A small health endpoint makes it easy to check whether the API is running.
app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to the To-Do List REST API" });
});

// Health check reports whether the HTTP server and MongoDB connection are ready.
app.get("/api/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  return res.status(databaseConnected ? 200 : 503).json({
    server: "Running",
    database: databaseConnected ? "MongoDB Connected" : "MongoDB Disconnected"
  });
});

// Development-only route used to demonstrate the global 500 error handler.
// It is intentionally unavailable when NODE_ENV is set to production.
app.get("/api/test-error", (req, res, next) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).json({ error: "Route not found." });
  }

  next(new Error("This is a deliberate test error."));
});

// All task resources are grouped under the /api/tasks collection URL.
app.use("/api/tasks", taskRoutes);

// Keep these handlers after routes so they can catch unmatched paths and errors.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
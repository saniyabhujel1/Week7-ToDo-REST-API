const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

// Validate ObjectId values before querying MongoDB.
function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// POST /api/tasks - create a task.
router.post("/", async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    // Check title early to return a clear 400 response.
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "A non-empty title is required." });
    }

    const task = await Task.create({ title, description, isCompleted, dueDate });
    return res.status(201).json(task);
  } catch (error) {
    // Mongoose validation errors are client input errors, not server failures.
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

// GET /api/tasks - retrieve all tasks, optionally filtering completion state.
router.get("/", async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          error: "The completed query parameter must be true or false."
        });
      }
      filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// GET /api/tasks/:id - retrieve one task by its URL path identifier.
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "The task ID is not a valid MongoDB ObjectId." });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/tasks/:id - update only the fields supplied by the client.
router.patch("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "The task ID is not a valid MongoDB ObjectId." });
    }

    const allowedFields = ["title", "description", "isCompleted", "dueDate"];
    const updates = {};

    // Ignore fields outside the task model to prevent unintended updates.
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "Provide at least one valid task field to update." });
    }

    if (updates.title !== undefined &&
        (typeof updates.title !== "string" || !updates.title.trim())) {
      return res.status(400).json({ error: "Title must be a non-empty string." });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    return res.status(200).json(task);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

// PUT is supported as a convenient alias to the same validated update behavior.
router.put("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "The task ID is not a valid MongoDB ObjectId." });
    }

    const allowedFields = ["title", "description", "isCompleted", "dueDate"];
    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (typeof updates.title !== "string" || !updates.title.trim()) {
      return res.status(400).json({ error: "A non-empty title is required for PUT." });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) return res.status(404).json({ error: "Task not found." });
    return res.status(200).json(task);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
});

// DELETE /api/tasks/:id - permanently remove one task.
router.delete("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "The task ID is not a valid MongoDB ObjectId." });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found." });

    // 200 includes a confirmation message; the deleted record is not returned.
    return res.status(200).json({ message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
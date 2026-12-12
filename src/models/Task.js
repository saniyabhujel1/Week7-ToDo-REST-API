const mongoose = require("mongoose");

// Mongoose validates and structures every task stored in MongoDB.
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required."],
      trim: true,
      maxlength: [100, "Task title cannot exceed 100 characters."]
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    // Mongoose automatically maintains createdAt and updatedAt.
    timestamps: true,
    versionKey: false
  }
);

module.exports = mongoose.model("Task", taskSchema);
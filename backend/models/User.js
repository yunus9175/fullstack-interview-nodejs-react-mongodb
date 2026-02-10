const mongoose = require('mongoose');

/**
 * Task Model
 * 
 * Represents a simple task with title, description, and completion status.
 * This is intentionally minimal to keep the boilerplate interview-friendly.
 * 
 * Extensions to discuss in interviews:
 * - Add user association (userId field)
 * - Add priority levels
 * - Add due dates
 * - Add tags/categories
 */


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [20, 'Name cannot exceed 20 characters']
    },
    email: {
      type: String,
      trim: true,
      required: [true, 'Email is required'],
      index:true
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    }
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true
  }
);

// // Index for common queries (optional but good to mention in interviews)
// taskSchema.index({ completed: 1, createdAt: -1 });

module.exports = mongoose.model('User', userSchema);

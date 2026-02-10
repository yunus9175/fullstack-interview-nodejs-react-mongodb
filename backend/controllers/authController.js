const authServices = require('../services/authService');

/**
 * Task Controller
 * 
 * Controllers are responsible for:
 * - Receiving HTTP requests
 * - Extracting relevant data from req
 * - Calling appropriate service methods
 * - Sending HTTP responses
 * - Delegating business logic to services
 * 
 * Controllers should NOT contain business logic.
 * They're the "glue" between HTTP and your application logic.
 */

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks
 * @access  Public
 */
exports.authRegister = async (req, res, next) => {
  try {
    const user= await authServices.registerUser(req.body)
    
    res.status(201).json({
      success: true,
      count: user.length,
      data: user
    });
  } catch (error) {
    next(error); // Pass to error handler middleware
  }
};


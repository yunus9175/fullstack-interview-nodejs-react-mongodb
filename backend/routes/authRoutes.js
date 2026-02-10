const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

/**
 * Task Routes
 * 
 * Routes define the API endpoints and map them to controller methods.
 * This is where you'd add middleware for:
 * - Authentication (protect routes)
 * - Validation (validate request body/params)
 * - Rate limiting
 * - etc.
 * 
 * RESTful design:
 * - GET    /api/tasks      -> Get all tasks
 * - GET    /api/tasks/:id  -> Get single task
 * - POST   /api/tasks      -> Create task
 * - PUT    /api/tasks/:id  -> Update task
 * - DELETE /api/tasks/:id  -> Delete task
 */

// router.post('/register',authController.authRegister);
router.route('/register').post(authController.authRegister);


module.exports = router;

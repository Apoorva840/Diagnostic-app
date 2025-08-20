const express = require('express');
const router = express.Router();
const { register, login, logout } = require('../controllers/authController');
const { protect } = require('../middlewares/auth'); // Middleware to verify token

router.post('/register', register);
router.post('/login', login);
router.post('/logout', protect, logout); // Protected route

module.exports = router;

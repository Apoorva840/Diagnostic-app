const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const { allowRoles } = require('../middlewares/roles');
const { getAllUsers, getUserCount, updateUser, deleteUser } = require('../controllers/userController');

// GET all users (Admin only)
router.get('/', protect, allowRoles('Admin'), getAllUsers);

// GET user count
router.get('/count', protect, allowRoles('Admin'), getUserCount);

// UPDATE user by ID
router.put('/:id', protect, allowRoles('Admin'), updateUser);

router.delete('/:id', protect, allowRoles('Admin'), deleteUser);

module.exports = router;

const express = require('express');
const router = express.Router();
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

const orderController = require('../controllers/orderController');
const { protect } = require('../middlewares/auth');
const { allowRoles } = require('../middlewares/roles');
const { getOrderCount } = require('../controllers/orderController');

const uploadsPath = path.join(__dirname, '..', 'uploads');

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsPath),
  filename: (req, file, cb) => {
    const rnd = crypto.randomBytes(6).toString('hex');
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${rnd}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only PDF, JPG, and PNG files are allowed'));
  },
});

// Routes
router.post('/', protect, orderController.createOrder);
router.get('/me', protect, orderController.getOrdersForUser);
router.get('/lab', protect, allowRoles('Lab'), orderController.getOrdersForLab);
router.get('/lab/reports', protect, allowRoles('Lab'), orderController.getCompletedOrdersForLab);

// ✅ Upload report only when updating to Completed
router.patch('/:id/status', protect, allowRoles('Lab', 'Admin'), upload.single('report'), orderController.updateOrderStatus);

// Multer error handler
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.message.includes('Only')) {
    return res.status(400).json({ message: err.message });
  }
  next(err);
});

router.get('/count', protect, allowRoles('Admin'), getOrderCount);

module.exports = router;

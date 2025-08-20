const express = require('express');
const router = express.Router();
const { getAllLabs, getLabReports } = require('../controllers/labController');
const { protect } = require('../middlewares/auth');
const { allowRoles } = require('../middlewares/roles');
const { getLabCount } = require('../controllers/labController');
const { getLabOrderCount } = require('../controllers/labController');
const { updateLab, deleteLab } = require('../controllers/labController');


// Admin can get all labs
router.get('/', protect, allowRoles('Admin'), getAllLabs);

// Lab or Admin can get lab reports
router.get('/lab/reports', protect, allowRoles('Lab', 'Admin'), getLabReports);

router.get('/count', protect, allowRoles('Admin'), getLabCount);

router.get('/lab/orders/count', protect, allowRoles('Lab'), getLabOrderCount);

router.put('/:id', protect, allowRoles('Admin'), updateLab);

router.delete('/:id', protect, allowRoles('Admin'), deleteLab);

module.exports = router;

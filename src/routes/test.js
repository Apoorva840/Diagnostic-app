// src/routes/testRoutes.js
const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');
const upload = require('../middlewares/upload');

router.get('/', testController.getTests);
router.post('/', testController.createTest);

// Correct field name: 'file' to match frontend FormData.append("file", file)
router.post('/upload', upload.single('file'), testController.uploadPrescription);

module.exports = router;

// src/controllers/testController.js
// src/controllers/testController.js
const Test = require('../models/Test');

exports.getTests = async (req, res) => {
  try {
    const tests = await Test.find().sort('name');
    res.json(tests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createTest = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!name || price == null) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const exists = await Test.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: 'Test already exists' });
    }

    const test = await Test.create({ name, description, price });
    res.status(201).json(test);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Upload prescription
exports.uploadPrescription = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    res.status(200).json({
      message: 'Prescription uploaded successfully',
      filePath: `/uploads/${req.file.filename}`
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

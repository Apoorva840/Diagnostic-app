const User = require('../models/User');
const Order = require('../models/Order');

// Get all labs
exports.getAllLabs = async (req, res) => {
  try {
    // Fetch users with role 'Lab' and include name, labName, labCity, _id
    const labs = await User.find({ role: 'Lab' }).select('labName labCity name _id');
    res.json({ success: true, data: labs });
  } catch (err) {
    console.error('Error fetching labs:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get lab reports
exports.getLabReports = async (req, res) => {
  try {
    let reports;

    if (req.user.role === 'Lab') {
      // Lab: show only orders assigned to this lab
      reports = await Order.find({ lab: req.user._id })
        .populate('user', 'name email')
        .populate('items.test', 'name price');
    } else if (req.user.role === 'Admin') {
      // Admin: show all orders
      reports = await Order.find()
        .populate('user', 'name email')
        .populate('lab', 'name labCity')
        .populate('items.test', 'name price');
    } else {
      return res.status(403).json({ message: 'Forbidden: Only Lab/Admin can access' });
    }

    res.json({ success: true, data: reports });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getLabCount = async (req, res) => {
  try {
    const count = await User.countDocuments({ role: 'Lab' });
    res.json({ success: true, count });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getLabOrderCount = async (req, res) => {
  try {
    if (req.user.role !== 'Lab') {
      return res.status(403).json({ success: false, message: 'Forbidden: Labs only' });
    }

    const count = await Order.countDocuments({ lab: req.user._id });

    res.json({ success: true, count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateLab = async (req, res) => {
  try {
    const { id } = req.params;
    const { labName, labCity } = req.body;

    // Update only labName and labCity
    const lab = await User.findOneAndUpdate(
      { _id: id, role: 'Lab' }, // ensure only labs are updated
      { labName, labCity },
      { new: true, runValidators: true }
    );

    if (!lab) {
      return res.status(404).json({ success: false, message: 'Lab not found' });
    }

    res.json({ success: true, data: lab });
  } catch (err) {
    console.error("Error updating lab:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete lab
exports.deleteLab = async (req, res) => {
  try {
    const { id } = req.params;

    const lab = await User.findOneAndDelete({ _id: id, role: 'Lab' });

    if (!lab) {
      return res.status(404).json({ success: false, message: 'Lab not found' });
    }

    res.json({ success: true, message: 'Lab removed successfully' });
  } catch (err) {
    console.error("Error deleting lab:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

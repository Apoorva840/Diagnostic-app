const Order = require("../models/Order");
const Test = require("../models/Test");
const User = require("../models/User"); 

/**
 * Get orders for a lab (new + assigned)
 */
exports.getOrdersForLab = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ lab: req.user._id }, { lab: null }]
    })
      .populate("user", "name email")
      .populate("items.test", "name price");

    res.json({ success: true, data: orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get completed orders for a lab (Reports)
 */
exports.getCompletedOrdersForLab = async (req, res) => {
  try {
    const orders = await Order.find({
      lab: req.user._id,
      status: "Completed"
    })
      .populate("user", "name email")
      .populate("items.test", "name price");

    res.json({ success: true, data: orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update order status (Accept/Reject/Completed)
 * If status=Completed and file is uploaded → save report
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    let update = { status };

    if (status === "Accepted") {
      update.lab = req.user._id;
    }

    if (status === "Completed" && req.file) {
      update.report = {
        filename: req.file.filename,
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
        path: req.file.path,
        url: `/uploads/${req.file.filename}`,
      };
    }

    const order = await Order.findByIdAndUpdate(req.params.id, update, {
      new: true,
    })
      .populate("user", "name email")
      .populate("items.test", "name price");

    res.json({ success: true, data: order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get orders for logged-in user
 */
exports.getOrdersForUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('lab', 'name email')
      .populate('items.test', 'name price');

    res.json({ success: true, data: orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Create order (no report upload at creation time)
 */
exports.createOrder = async (req, res) => {
  try {
    const { items, lab, bookingDate } = req.body;

    let assignedLab = lab;
    if (!assignedLab) {
      const defaultLab = await User.findOne({ role: 'Lab' });
      if (!defaultLab) {
        return res.status(400).json({ message: 'No Lab available to assign order' });
      }
      assignedLab = defaultLab._id;
    }

    const orderItems = items.map(i => ({
      test: i.test,
      price: i.price,
    }));

    const order = new Order({
      user: req.user._id,
      lab: assignedLab,
      items: orderItems,
      bookingDate,
    });

    await order.save();
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrderCount = async (req, res) => {
  try {
    const count = await Order.countDocuments();
    res.json({ success: true, count });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

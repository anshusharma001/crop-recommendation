const express = require("express");
const router = express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");
const User = require("../models/User");
const Prediction = require("../models/Prediction");

router.use(adminMiddleware);

router.get("/stats", async (req, res) => {
  try {
    const [totalUsers, totalPredictions, topCrops] = await Promise.all([
      User.countDocuments(),
      Prediction.countDocuments(),
      Prediction.aggregate([
        {
          $group: {
            _id: { $ifNull: ["$recommended", "$crop"] },
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
    ]);

    res.json({
      totalUsers,
      totalPredictions,
      topCrops: topCrops.map((item) => ({
        crop: item._id || "Unknown",
        count: item.count,
      })),
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to load admin stats", error: err.message });
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch users", error: err.message });
  }
});

router.patch("/users/:id/role", async (req, res) => {
  try {
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) {
      return res
        .status(400)
        .json({ message: "Invalid role. Use 'user' or 'admin'" });
    }

    if (req.user._id.toString() === req.params.id && role !== "admin") {
      return res
        .status(400)
        .json({ message: "You cannot remove your own admin role" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true },
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to update role", error: err.message });
  }
});

router.delete("/users/:id", async (req, res) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return res
        .status(400)
        .json({ message: "You cannot delete your own account" });
    }

    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete user", error: err.message });
  }
});

router.get("/predictions", async (req, res) => {
  try {
    const predictions = await Prediction.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
    res.json(predictions);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch predictions", error: err.message });
  }
});

router.delete("/predictions/:id", async (req, res) => {
  try {
    const deleted = await Prediction.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Prediction not found" });
    }
    res.json({ message: "Prediction deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete prediction", error: err.message });
  }
});

module.exports = router;

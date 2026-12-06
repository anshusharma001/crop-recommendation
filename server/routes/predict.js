const express = require("express");
const { predictCrop, getHistory } = require("../controllers/predictController");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.post("/predict", protect, predictCrop);
router.get("/history", protect, getHistory);

module.exports = router;
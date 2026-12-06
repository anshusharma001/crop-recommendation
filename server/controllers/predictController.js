const axios = require("axios");
const mongoose = require("mongoose");
const Prediction = require("../models/Prediction");

const FIELDS = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"];

exports.predictCrop = async (req, res) => {
  try {
    const input = {};
    for (const f of FIELDS) {
      const v = Number(req.body[f]);
      if (req.body[f] === undefined || req.body[f] === "" || Number.isNaN(v)) {
        return res.status(400).json({ error: `Invalid value for ${f}` });
      }
      input[f] = v;
    }

    const { data } = await axios.post(
      `${process.env.ML_SERVICE_URL}/predict`,
      input,
    );

    if (mongoose.connection.readyState === 1) {
      await Prediction.create({ user: req.user.id, input, ...data });
    }

    res.json(data);
  } catch (err) {
    if (err.response && err.response.status === 422) {
      return res.status(400).json({ error: "Input values out of valid range" });
    }
    console.error(err.message);
    res
      .status(500)
      .json({ error: "Prediction failed. Is the ML service running?" });
  }
};

exports.getHistory = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json([]);
    const items = await Prediction.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch history" });
  }
};

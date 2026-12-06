const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    input: {
      N: Number,
      P: Number,
      K: Number,
      temperature: Number,
      humidity: Number,
      ph: Number,
      rainfall: Number,
    },
    recommended: String,
    top3: [{ crop: String, confidence: Number }],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Prediction", predictionSchema);

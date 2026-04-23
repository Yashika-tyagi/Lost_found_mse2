const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },
    itemName: { type: String, required: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ["Lost", "Found"],
      required: true
    },
    location: { type: String, required: true },
    date: { type: String, required: true },
    contactInfo: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
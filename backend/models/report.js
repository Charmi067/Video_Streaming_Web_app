const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  targetid: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  targettype: {
    type: String,
    enum: ["Video", "Comment"],
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "reviewed", "resolved"],
    default: "pending",
  },
}, { timestamps: true });

module.exports = mongoose.model("report", reportSchema);


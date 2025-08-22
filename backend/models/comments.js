const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  video:   { type: mongoose.Schema.Types.ObjectId, ref: "video", required: true },
  text:    { type: String, required: true },
  likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
  replies: [{ type: mongoose.Schema.Types.ObjectId, ref: "comment" }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("comment", commentSchema);

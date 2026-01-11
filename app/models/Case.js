const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, enum: ["open", "in-progress", "closed"], default: "open" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Case", caseSchema);




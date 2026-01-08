const mongoose = require("mongoose");

const LeaveSchema = mongoose.Schema(
  {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    user: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const LeaveModel = mongoose.model("Leave", LeaveSchema);

module.exports = { LeaveModel };
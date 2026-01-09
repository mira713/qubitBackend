const express = require("express");
const adminRouter = express.Router();
const jwt = require("jsonwebtoken");
require("dotenv").config();
const { LeaveModel } = require("../model/leaveModel");

// View all leave requests
adminRouter.get("/leaves",  async (req, res) => {
  try {
    const leaves = await LeaveModel.find().sort({ createdAt: -1 }).populate("user", "name email");
    res.send(leaves);
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

// Approve or reject a leave
adminRouter.patch("/leaves/:id",  async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).send({ error: "Status must be 'Approved' or 'Rejected'" });
    }
    const updated = await LeaveModel.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate("user", "name email");
    if (!updated) return res.status(404).send({ error: "Leave request not found" });
    res.send({ message: "Status updated", leave: updated });
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

// delete a leave request
adminRouter.delete("/leaves/:id",  async (req, res) => {
  try {
    const deleted = await LeaveModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ error: "Leave request not found" });
    res.send({ message: "Leave request deleted" });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
 
module.exports = { adminRouter };
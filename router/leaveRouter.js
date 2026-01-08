const express = require("express");
const leaveRouter = express.Router();
const { LeaveModel } = require("../model/leaveModel");
const { authenticate } = require("../middleware/authenticate");

// Apply for leave
leaveRouter.post("/apply", authenticate, async (req, res) => {
    console.log(req.user)
  try {
    const { startDate, endDate, reason } = req.body;
    if (!startDate || !endDate || !reason) {
      return res.status(400).send({ error: "startDate, endDate and reason are required" });
    }
    const s = new Date(startDate);
    const e = new Date(endDate);
    if (isNaN(s) || isNaN(e) || e < s) {
      return res.status(400).send({ error: "Invalid dates" });
    }
    const newLeave = new LeaveModel({ user: req.user._id, startDate: s, endDate: e, reason });
    await newLeave.save();
    res.status(201).send({ message: "Leave applied", leave: newLeave });
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

// View own leaves
leaveRouter.get("/my-leaves", authenticate, async (req, res) => {
  try {
    const leaves = await LeaveModel.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.send(leaves);
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

module.exports = { leaveRouter };
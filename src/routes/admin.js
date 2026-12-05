const express = require("express");
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Inquiry = require("../models/Inquiry");
const asyncHandler = require("../middleware/async");
const requireAdmin = require("../middleware/admin");

const router = express.Router();
const STATUSES = ["new", "confirmed", "completed", "declined"];

router.use(requireAdmin);

router.get(
  "/overview",
  asyncHandler(async (req, res) => {
    const [bookings, inquiries] = await Promise.all([
      Booking.find().sort({ createdAt: -1 }),
      Inquiry.find().sort({ createdAt: -1 }),
    ]);
    res.json({ bookings, inquiries });
  })
);

router.patch(
  "/bookings/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid reservation." });
    }
    if (!STATUSES.includes(req.body.status)) {
      return res.status(400).json({ message: "Unknown status." });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: "Reservation not found." });
    res.json(booking);
  })
);

router.delete(
  "/bookings/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid reservation." });
    }
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  })
);

router.delete(
  "/inquiries/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid message." });
    }
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  })
);

module.exports = router;

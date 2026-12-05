const express = require("express");
const Testimonial = require("../models/Testimonial");
const asyncHandler = require("../middleware/async");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const notes = await Testimonial.find().sort({ order: 1 });
    res.json(notes);
  })
);

module.exports = router;

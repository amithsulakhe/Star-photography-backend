const express = require("express");
const GalleryItem = require("../models/GalleryItem");
const Service = require("../models/Service");
const Testimonial = require("../models/Testimonial");
const asyncHandler = require("../middleware/async");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const [gallery, services, testimonials] = await Promise.all([
      GalleryItem.find({ featured: true }).sort({ order: 1 }).limit(6),
      Service.find().sort({ order: 1 }),
      Testimonial.find().sort({ order: 1 }),
    ]);
    res.json({ gallery, services, testimonials });
  })
);

module.exports = router;

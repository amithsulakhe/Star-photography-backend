const express = require("express");
const Service = require("../models/Service");
const asyncHandler = require("../middleware/async");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const services = await Service.find().sort({ order: 1 });
    res.json(services);
  })
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const service = await Service.findOne({ slug: req.params.slug });
    if (!service) return res.status(404).json({ message: "Experience not found" });
    res.json(service);
  })
);

module.exports = router;

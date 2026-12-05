const express = require("express");
const GalleryItem = require("../models/GalleryItem");
const asyncHandler = require("../middleware/async");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.category && req.query.category !== "all") {
      filter.category = req.query.category;
    }
    if (req.query.featured === "true") filter.featured = true;
    const items = await GalleryItem.find(filter).sort({ order: 1 });
    res.json(items);
  })
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const items = await GalleryItem.find().sort({ order: 1 });
    const index = items.findIndex((item) => item.slug === req.params.slug);
    if (index === -1) {
      return res.status(404).json({ message: "Photograph not found" });
    }
    const prev = items[index - 1] || null;
    const next = items[index + 1] || null;
    res.json({
      item: items[index],
      prev: prev && { slug: prev.slug, title: prev.title },
      next: next && { slug: next.slug, title: next.title },
    });
  })
);

module.exports = router;

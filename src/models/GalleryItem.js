const mongoose = require("mongoose");

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["milky-way", "aurora", "deep-sky", "portrait", "landscape"],
    },
    location: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    caption: { type: String, required: true, trim: true },
    story: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    frame: { type: String, enum: ["wide", "tall", "square"], default: "wide" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GalleryItem", galleryItemSchema);

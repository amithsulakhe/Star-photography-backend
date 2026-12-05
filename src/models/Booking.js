const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "", trim: true },
    preferredDate: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    packageName: { type: String, required: true, trim: true },
    guests: { type: Number },
    message: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["new", "confirmed", "completed", "declined"],
      default: "new",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);

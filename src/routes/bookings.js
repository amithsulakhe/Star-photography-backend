const express = require("express");
const { body } = require("express-validator");
const Booking = require("../models/Booking");
const asyncHandler = require("../middleware/async");
const validate = require("../middleware/validate");

const router = express.Router();

router.post(
  "/",
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Tell us your name."),
  body("email").trim().isEmail().withMessage("That email does not look usable.").normalizeEmail(),
  body("phone").optional({ checkFalsy: true }).trim().isLength({ max: 40 }).withMessage("Phone is too long."),
  body("preferredDate")
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Tell us a date, a moon, or a season."),
  body("location").trim().isLength({ min: 2, max: 120 }).withMessage("Where should we stand?"),
  body("packageName").trim().isLength({ min: 2, max: 80 }).withMessage("Choose an experience."),
  body("guests")
    .optional({ checkFalsy: true })
    .isInt({ min: 1, max: 12 })
    .withMessage("Guests should be between 1 and 12."),
  body("message").optional({ checkFalsy: true }).trim().isLength({ max: 2000 }).withMessage("Keep the note under 2000 characters."),
  validate,
  asyncHandler(async (req, res) => {
    if (req.body.company) return res.status(201).json({ ok: true });

    const booking = await Booking.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone || "",
      preferredDate: req.body.preferredDate,
      location: req.body.location,
      packageName: req.body.packageName,
      guests: req.body.guests ? Number(req.body.guests) : undefined,
      message: req.body.message || "",
    });

    res.status(201).json({ ok: true, id: booking._id });
  })
);

module.exports = router;

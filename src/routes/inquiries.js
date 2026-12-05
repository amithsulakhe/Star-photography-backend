const express = require("express");
const { body } = require("express-validator");
const Inquiry = require("../models/Inquiry");
const asyncHandler = require("../middleware/async");
const validate = require("../middleware/validate");

const router = express.Router();

router.post(
  "/",
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Tell us your name."),
  body("email").trim().isEmail().withMessage("That email does not look usable.").normalizeEmail(),
  body("subject").optional({ checkFalsy: true }).trim().isLength({ max: 120 }).withMessage("Subject is too long."),
  body("message").trim().isLength({ min: 8, max: 2000 }).withMessage("Write a short note, at least a sentence."),
  validate,
  asyncHandler(async (req, res) => {
    if (req.body.company) return res.status(201).json({ ok: true });

    const inquiry = await Inquiry.create({
      name: req.body.name,
      email: req.body.email,
      subject: req.body.subject || "",
      message: req.body.message,
    });

    res.status(201).json({ ok: true, id: inquiry._id });
  })
);

module.exports = router;

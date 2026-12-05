const crypto = require("crypto");

function safeEqual(leftValue, rightValue) {
  const left = Buffer.from(String(leftValue));
  const right = Buffer.from(String(rightValue));
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

module.exports = function requireAdmin(req, res, next) {
  const provided = req.get("x-admin-key") || "";
  const expected = process.env.ADMIN_KEY || "";
  if (!expected || !provided || !safeEqual(provided, expected)) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};

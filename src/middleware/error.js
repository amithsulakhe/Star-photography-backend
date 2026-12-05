const redact = require("../lib/redact");

module.exports = function errorHandler(err, req, res, next) {
  console.error(redact(err));
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  res.status(status).json({
    message: status === 500 ? "Something went wrong." : err.message,
  });
};

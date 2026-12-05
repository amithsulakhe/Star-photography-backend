function redact(error) {
  return String(error && error.message ? error.message : error).replace(
    /mongodb(\+srv)?:\/\/[^@\s]+@/gi,
    "mongodb$1://***@"
  );
}

module.exports = redact;

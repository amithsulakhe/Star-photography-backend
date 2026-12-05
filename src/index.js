require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/error");

const app = express();
const port = process.env.PORT || 5000;
const origin = process.env.CLIENT_ORIGIN || "http://localhost:3000";
//helment
app.use(helmet());
app.use(
  cors({
    origin: origin.split(",").map((value) => value.trim()),
    allowedHeaders: ["Content-Type", "x-admin-key"],
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "32kb" }));
app.get("/", (req, res) => {
  res.json({ message: "Star Photography API is running" });
});
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "star-photography" });
});

app.use("/api/home", require("./routes/home"));
app.use("/api/gallery", require("./routes/gallery"));
app.use("/api/services", require("./routes/services"));
app.use("/api/testimonials", require("./routes/testimonials"));
app.use("/api/bookings", require("./routes/bookings"));
app.use("/api/inquiries", require("./routes/inquiries"));
app.use("/api/admin", require("./routes/admin"));

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use(errorHandler);

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Star Photography API listening on ${port}`);
  });
});

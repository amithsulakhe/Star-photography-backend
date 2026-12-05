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
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Star Photography</title>
        <style>
          body {
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            font-family: Georgia, "Times New Roman", serif;
            background: #111;
            color: #f6f1e7;
          }
          h1 { font-weight: 400; font-size: 2.4rem; }
        </style>
      </head>
      <body>
        <h1>Anwanti didi 😊</h1>
      </body>
    </html>
  `);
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

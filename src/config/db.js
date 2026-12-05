const mongoose = require("mongoose");
const redact = require("../lib/redact");

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI");
    process.exit(1);
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 12000,
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection failed");
    console.error(redact(error));
    process.exit(1);
  }
}

module.exports = connectDB;

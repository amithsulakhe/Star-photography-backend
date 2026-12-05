require("dotenv").config();
const mongoose = require("mongoose");
const redact = require("./lib/redact");
const GalleryItem = require("./models/GalleryItem");
const Service = require("./models/Service");
const Testimonial = require("./models/Testimonial");
const { gallery, services, testimonials } = require("./data/catalog");

async function seed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("Missing MONGODB_URI");
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 12000,
  });

  await GalleryItem.deleteMany({});
  await Service.deleteMany({});
  await Testimonial.deleteMany({});

  await GalleryItem.insertMany(gallery);
  await Service.insertMany(services);
  await Testimonial.insertMany(testimonials);

  console.log(`Seeded ${gallery.length} photographs, ${services.length} experiences, ${testimonials.length} notes.`);
  console.log("Reservations and messages were left untouched.");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error("Seed failed");
  console.error(redact(error));
  process.exit(1);
});

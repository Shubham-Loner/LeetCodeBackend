const mongoose = require("mongoose");

async function main() {
  try {
    await mongoose.connect(process.env.DB_CONNECT_STRING);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // stop app if DB fails
  }
}

module.exports = main;

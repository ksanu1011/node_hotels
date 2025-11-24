const mongoose = require("mongoose");

// const mongoDBURL = "mongodb://127.0.0.1:27017/hotels";
const mongoDBURL = process.env.DB_URL;


mongoose.connect(mongoDBURL);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("🔥 Mongoose connected to", mongoDBURL);
});

db.on("error", (err) => {
  console.log("❌ Mongoose connection error:", err);
});

db.on("disconnected", () => {
  console.log("⚠️ Mongoose disconnected");
});

module.exports = db;

const mongoose = require("mongoose");

// Define the URL
const mongoDBURL = process.env.DB_URL;

// --- DEBUG BLOCK (This helps us track the issue) ---
console.log("---------------------------------------");
console.log("DEBUG: Attempting to connect to DB...");
console.log("DEBUG: The URL being used is: ", mongoDBURL); 
console.log("---------------------------------------");
// --------------------------------------------------

// Connect
mongoose.connect(mongoDBURL);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("🔥 Mongoose connected successfully!");
});

db.on("error", (err) => {
  console.log("❌ Mongoose connection error:", err);
});

db.on("disconnected", () => {
  console.log("⚠️ Mongoose disconnected");
});

module.exports = db;
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require("fs");
const path = require("path");
require('dotenv').config();

const travelRoutes = require('./routes/travelRoutes');
const foodRoutes = require('./routes/foodRoutes');
const accommodationRoutes = require('./routes/accommodationRoutes');
const otherRoutes = require('./routes/otherRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("✅ uploads folder created at:", uploadDir);
} else {
  console.log("📂 uploads folder exists at:", uploadDir);
}

app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(uploadDir));


app.use(travelRoutes);
app.use(foodRoutes);
app.use(accommodationRoutes);
app.use(otherRoutes);


mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('MongoDB connected');

    // Listen on all network interfaces
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Access via local network: http://10.74.187.195:${PORT}`);
    });
  })
  .catch((err) => console.log('MongoDB connection error:', err));



// server.js
// const express = require("express");
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");
// require("dotenv").config();

// const travelRoutes = require("./routes/travelRoutes");
// const foodRoutes = require("./routes/foodRoutes");
// const accommodationRoutes = require("./routes/accommodationRoutes");
// const otherRoutes = require("./routes/otherRoutes");
// const pool = require("./db"); // ✅ Import MySQL connection

// const app = express();
// const PORT = process.env.PORT || 5000;

// // ✅ Ensure uploads folder exists
// const uploadDir = path.join(__dirname, "uploads");
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
//   console.log("✅ uploads folder created at:", uploadDir);
// } else {
//   console.log("📂 uploads folder exists at:", uploadDir);
// }

// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static(uploadDir));


// app.use(travelRoutes);
// app.use(foodRoutes);
// app.use(accommodationRoutes);
// app.use(otherRoutes);


// (async () => {
//   try {
//     const [rows] = await pool.query("SELECT NOW() AS currentTime");
//     console.log("✅ MySQL Connected:", rows[0].currentTime);

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   } catch (err) {
//     console.error("❌ MySQL connection error:", err);
//   }
// })();

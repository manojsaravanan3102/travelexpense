const express = require("express");
const multer = require("multer");
const { createAccommodationExpense } = require("../controllers/accommodationController"); // 👈 must exist

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post(
  "/api/accommodation",
  upload.fields([
    { name: "billProof", maxCount: 1 },
    { name: "onlineProof", maxCount: 1 },
  ]),
  createAccommodationExpense
);

module.exports = router;

// const express = require("express");
// const multer = require("multer");
// const {
//   createAccommodationExpense,
//   getAllAccommodations,
//   getAccommodationById,
//   deleteAccommodation,
// } = require("../controllers/accommodationController");

// const router = express.Router();

// // Multer setup for file uploads
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });
// const upload = multer({ storage });

// // Routes
// router.post("/api/accommodation", upload.single("proof"), createAccommodationExpense);
// router.get("/api/accommodation", async (req, res) => {
//   const data = await getAllAccommodations();
//   res.json(data);
// });
// router.get("/api/accommodation/:id", async (req, res) => {
//   const data = await getAccommodationById(req.params.id);
//   res.json(data);
// });
// router.delete("/api/accommodation/:id", async (req, res) => {
//   const success = await deleteAccommodation(req.params.id);
//   if (success) res.json({ message: "Accommodation deleted" });
//   else res.status(404).json({ error: "Not found" });
// });

// module.exports = router;


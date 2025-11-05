const express = require("express");
const multer = require("multer");
const { createOtherExpense } = require("../controllers/otherController"); // 👈 make sure path is correct

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post(
  "/api/other",
  upload.fields([
    { name: "billProof", maxCount: 1 },
    { name: "onlineProof", maxCount: 1 },
  ]),
  createOtherExpense
);

module.exports = router;

// const express = require("express");
// const {
//   createOtherExpense,
//   getAllOtherExpenses,
//   getOtherExpenseById,
//   deleteOtherExpense,
// } = require("../models/otherModel");

// const router = express.Router();

// router.post("/api/other", async (req, res) => {
//   const id = await createOtherExpense(req.body);
//   res.status(201).json({ id, message: "Other expense added" });
// });

// router.get("/api/other", async (req, res) => {
//   const data = await getAllOtherExpenses();
//   res.json(data);
// });

// router.get("/api/other/:id", async (req, res) => {
//   const data = await getOtherExpenseById(req.params.id);
//   res.json(data);
// });

// router.delete("/api/other/:id", async (req, res) => {
//   const success = await deleteOtherExpense(req.params.id);
//   if (success) res.json({ message: "Other expense deleted" });
//   else res.status(404).json({ error: "Not found" });
// });

// module.exports = router;

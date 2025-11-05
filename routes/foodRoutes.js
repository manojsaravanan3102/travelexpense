const express = require("express");
const multer = require("multer");
const { createFoodExpense } = require("../controllers/foodController"); // 👈 problem if not exported

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post(
  "/api/food",
  upload.fields([
    { name: "billProof", maxCount: 1 },
    { name: "onlineProof", maxCount: 1 },
  ]),
  createFoodExpense
);

module.exports = router;

// const express = require("express");
// const {
//   createFoodExpense,
//   getAllFoodExpenses,
//   getFoodExpenseById,
//   deleteFoodExpense,
// } = require("../models/foodModel");

// const router = express.Router();

// router.post("/api/food", async (req, res) => {
//   const id = await createFoodExpense(req.body);
//   res.status(201).json({ id, message: "Food expense added" });
// });

// router.get("/api/food", async (req, res) => {
//   const data = await getAllFoodExpenses();
//   res.json(data);
// });

// router.get("/api/food/:id", async (req, res) => {
//   const data = await getFoodExpenseById(req.params.id);
//   res.json(data);
// });

// router.delete("/api/food/:id", async (req, res) => {
//   const success = await deleteFoodExpense(req.params.id);
//   if (success) res.json({ message: "Food expense deleted" });
//   else res.status(404).json({ error: "Not found" });
// });

// module.exports = router;

const express = require("express");
const upload = require("../middlewares/upload"); // your multer config
const { createTravelExpense } = require("../controllers/travelController");

const router = express.Router();


router.post(
  "/api/travel",
  upload.fields([
    { name: "billProof", maxCount: 1 },
    { name: "onlineProof", maxCount: 1 },
  ]),
  createTravelExpense
);

module.exports = router;



// const express = require("express");
// const {
//   createTravelExpense,
//   getAllTravelExpenses,
//   getTravelExpenseById,
//   deleteTravelExpense,
// } = require("../models/travelModel");

// const router = express.Router();

// router.post("/api/travel", async (req, res) => {
//   const id = await createTravelExpense(req.body);
//   res.status(201).json({ id, message: "Travel expense added" });
// });

// router.get("/api/travel", async (req, res) => {
//   const data = await getAllTravelExpenses();
//   res.json(data);
// });

// router.get("/api/travel/:id", async (req, res) => {
//   const data = await getTravelExpenseById(req.params.id);
//   res.json(data);
// });

// router.delete("/api/travel/:id", async (req, res) => {
//   const success = await deleteTravelExpense(req.params.id);
//   if (success) res.json({ message: "Travel expense deleted" });
//   else res.status(404).json({ error: "Not found" });
// });

// module.exports = router;


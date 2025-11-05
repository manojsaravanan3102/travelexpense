// controllers/foodController.js
// const FoodExpense = require("../models/FoodExpense");

// exports.createFoodExpense = async (req, res) => {
//   try {
//     console.log("📥 Body:", req.body);
//     console.log("📂 File:", req.file);

//     const food = new FoodExpense({
//       item: req.body.item,
//       time: req.body.time,
//       amount: req.body.amount,
//       spentFor: req.body.spentFor,
//       proof: req.file ? req.file.path : null,
//     });

//     await food.save();
//     res.status(201).json({ message: "✅ Food expense saved!", food });
//   } catch (error) {
//     console.error("❌ Error saving food:", error);
//     res.status(500).json({ error: "Failed to save food expense" });
//   }
// };

const FoodExpense = require("../models/FoodExpense");

exports.createFoodExpense = async (req, res) => {
  try {
    let { spentFor, ...rest } = req.body;

    // Ensure spentFor is always an array
    if (typeof spentFor === "string") {
      try {
        spentFor = JSON.parse(spentFor.replace(/'/g, '"'));
      } catch {
        spentFor = [spentFor];
      }
    } else if (!Array.isArray(spentFor)) {
      spentFor = [spentFor || "Unknown"];
    }

    const food = new FoodExpense({
      ...rest,
      spentFor,
      billProof: req.files?.billProof ? `/uploads/${req.files.billProof[0].filename}` : null,
      onlineProof: req.files?.onlineProof ? `/uploads/${req.files.onlineProof[0].filename}` : null,
    });

    await food.save();
    res.status(201).json({ message: "✅ Food expense saved!", food });
  } catch (error) {
    console.error("❌ Error saving food:", error);
    res.status(500).json({ error: "❌ Failed to save food expense", details: error.message });
  }
};

// Optional: Get all food expenses
exports.getAllFoodExpenses = async (req, res) => {
  try {
    const expenses = await FoodExpense.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.error("❌ Error fetching food expenses:", err);
    res.status(500).json({ error: "Failed to fetch food expenses" });
  }
};



// const OtherExpense = require("../models/OtherExpense");

// exports.createOtherExpense = async (req, res) => {
//   try {
//     console.log("📥 Body:", req.body);
//     console.log("📂 File:", req.file);

//     const other = new OtherExpense({
//       description: req.body.description,
//       amount: req.body.amount,
//       spentFor: req.body.spentFor,
//       proof: req.file ? req.file.path : null,
//     });

//     await other.save();
//     res.status(201).json({ message: "✅ Other expense saved!", other });
//   } catch (error) {
//     console.error("❌ Error saving other expense:", error);
//     res.status(500).json({ error: "Failed to save other expense" });
//   }
// };

// const Other = require("../models/OtherExpense");

// exports.createOtherExpense = async (req, res) => {
//   try {
//     const data = {
//       ...req.body,
//       proof: req.file ? req.file.filename : null,
//     };

//     const other = new Other(data);
//     await other.save();

//     res.status(201).json({ message: "Other expense saved", other });
//   } catch (error) {
//     console.error("Error saving other expense:", error);
//     res.status(500).json({ error: "Failed to save other expense" });
//   }
// };

const Other = require("../models/OtherExpense");

exports.createOtherExpense = async (req, res) => {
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

    const other = new Other({
      ...rest,
      spentFor,
      billProof: req.files?.billProof ? `/uploads/${req.files.billProof[0].filename}` : null,
      onlineProof: req.files?.onlineProof ? `/uploads/${req.files.onlineProof[0].filename}` : null,
    });

    await other.save();
    res.status(201).json({ message: "✅ Other expense saved!", other });
  } catch (error) {
    console.error("❌ Error saving other expense:", error);
    res.status(500).json({ error: "Failed to save other expense", details: error.message });
  }
};

// Optional: Get all other expenses
exports.getAllOtherExpenses = async (req, res) => {
  try {
    const expenses = await Other.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.error("❌ Error fetching other expenses:", err);
    res.status(500).json({ error: "Failed to fetch other expenses" });
  }
};



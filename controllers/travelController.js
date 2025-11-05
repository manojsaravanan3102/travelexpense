// const Travel = require("../models/TravelExpense");

// exports.createTravel = async (req, res) => {
//   try {
//     const data = {
//       ...req.body, // all form fields (mode, origin, destination, amount, spentFor)
//       proof: req.file ? req.file.filename : null, // file if uploaded
//     };

//     const travel = new Travel(data);
//     await travel.save();

//     res.status(201).json({ message: "✅ Travel expense saved", travel });
//   } catch (err) {
//     console.error("Error saving travel:", err);
//     res.status(500).json({ error: "❌ Failed to save travel expense" });
//   }
// };

const TravelExpense = require("../models/TravelExpense");

exports.createTravelExpense = async (req, res) => {
  try {
    let { mode, origin, destination, amount, spentFor } = req.body;

    // Ensure spentFor is array
    if (typeof spentFor === "string") {
      try { spentFor = JSON.parse(spentFor.replace(/'/g, '"')); }
      catch { spentFor = [spentFor]; }
    } else if (!Array.isArray(spentFor)) {
      spentFor = [spentFor || "Unknown"];
    }

    const newExpense = new TravelExpense({
      mode,
      origin,
      destination,
      amount,
      spentFor,
      billProof: req.files?.billProof ? `/uploads/${req.files.billProof[0].filename}` : null,
      onlineProof: req.files?.onlineProof ? `/uploads/${req.files.onlineProof[0].filename}` : null,
    });

    await newExpense.save();
    res.status(201).json({ message: "✅ Travel expense saved!", newExpense });
  } catch (err) {
    console.error("❌ Error saving travel expense:", err);
    res.status(500).json({ error: "Failed to save travel expense", details: err.message });
  }
};



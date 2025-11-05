// const AccommodationExpense = require("../models/AccommodationExpense");

// exports.createAccommodationExpense = async (req, res) => {
//   try {
//     const { hotelName, location, checkIn, checkOut, amount, spentFor } = req.body;

//     const newExpense = new AccommodationExpense({
//       hotelName,
//       location,
//       checkIn,
//       checkOut,
//       amount,
//       spentFor,
//       proof: req.file ? `/uploads/${req.file.filename}` : null,
//     });

//     await newExpense.save();
//     res.status(201).json(newExpense);
//   } catch (error) {
//     console.error("Error saving accommodation:", error);
//     res.status(500).json({ error: "Failed to save accommodation" });
//   }
// };

const AccommodationExpense = require("../models/AccommodationExpense");

exports.createAccommodationExpense = async (req, res) => {
  try {
    let { hotelName, location, checkIn, checkOut, amount, spentFor } = req.body;

    
    if (typeof spentFor === "string") {
      try {
        spentFor = JSON.parse(spentFor.replace(/'/g, '"'));
      } catch {
        spentFor = [spentFor];
      }
    } else if (!Array.isArray(spentFor)) {
      spentFor = [spentFor || "Unknown"];
    }

    const newExpense = new AccommodationExpense({
      hotelName,
      location,
      checkIn,
      checkOut,
      amount,
      spentFor,
      billProof: req.files?.billProof ? `/uploads/${req.files.billProof[0].filename}` : null,
      onlineProof: req.files?.onlineProof ? `/uploads/${req.files.onlineProof[0].filename}` : null,
    });

    await newExpense.save();
    res.status(201).json({ message: "✅ Accommodation expense saved!", newExpense });
  } catch (error) {
    console.error("❌ Error saving accommodation:", error);
    res.status(500).json({ error: "❌ Failed to save accommodation expense", details: error.message });
  }
};

// Optional: Get all accommodation expenses
exports.getAllAccommodationExpenses = async (req, res) => {
  try {
    const expenses = await AccommodationExpense.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.error("❌ Error fetching accommodation expenses:", err);
    res.status(500).json({ error: "Failed to fetch accommodation expenses" });
  }
};



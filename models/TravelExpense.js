const mongoose = require('mongoose');

const travelSchema = new mongoose.Schema({
  mode: String,
  origin: String,
  destination: String,
  amount: Number,
  spentFor: [{ type: String }],
  billProof: String,       
  onlineProof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('TravelExpense', travelSchema);


// const pool = require("../db");


// async function createTravelExpense(data) {
//   const { mode, origin, destination, amount, spentFor, proof } = data;

//   const [result] = await pool.query(
//     `INSERT INTO travel_expenses
//       (mode, origin, destination, amount, spentFor, proof, createdAt)
//      VALUES (?, ?, ?, ?, ?, ?, NOW())`,
//     [mode, origin, destination, amount, spentFor, proof]
//   );

//   return result.insertId;
// }


// async function getAllTravelExpenses() {
//   const [rows] = await pool.query(
//     "SELECT * FROM travel_expenses ORDER BY createdAt DESC"
//   );
//   return rows;
// }


// async function getTravelExpenseById(id) {
//   const [rows] = await pool.query(
//     "SELECT * FROM travel_expenses WHERE id = ?",
//     [id]
//   );
//   return rows[0];
// }


// async function deleteTravelExpense(id) {
//   const [result] = await pool.query(
//     "DELETE FROM travel_expenses WHERE id = ?",
//     [id]
//   );
//   return result.affectedRows > 0;
// }

// module.exports = {
//   createTravelExpense,
//   getAllTravelExpenses,
//   getTravelExpenseById,
//   deleteTravelExpense,
// };

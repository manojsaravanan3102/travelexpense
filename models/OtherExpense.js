const mongoose = require('mongoose');

const otherSchema = new mongoose.Schema({
  description: String,
  amount: Number,
  spentFor: [{ type: String }],
  billProof: String,       
  onlineProof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('OtherExpense', otherSchema);

// const pool = require("../db");


// async function createOtherExpense(data) {
//   const { description, amount, spentFor, proof } = data;

//   const [result] = await pool.query(
//     `INSERT INTO other_expenses
//       (description, amount, spentFor, proof, createdAt)
//      VALUES (?, ?, ?, ?, NOW())`,
//     [description, amount, spentFor, proof]
//   );

//   return result.insertId;
// }


// async function getAllOtherExpenses() {
//   const [rows] = await pool.query(
//     "SELECT * FROM other_expenses ORDER BY createdAt DESC"
//   );
//   return rows;
// }


// async function getOtherExpenseById(id) {
//   const [rows] = await pool.query(
//     "SELECT * FROM other_expenses WHERE id = ?",
//     [id]
//   );
//   return rows[0];
// }


// async function deleteOtherExpense(id) {
//   const [result] = await pool.query(
//     "DELETE FROM other_expenses WHERE id = ?",
//     [id]
//   );
//   return result.affectedRows > 0;
// }

// module.exports = {
//   createOtherExpense,
//   getAllOtherExpenses,
//   getOtherExpenseById,
//   deleteOtherExpense,
// };

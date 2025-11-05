
const mongoose = require("mongoose");

const foodExpenseSchema = new mongoose.Schema({
  item: String,
  time: String,
  amount: Number,
  spentFor: [{ type: String }],
  billProof: String,       
  onlineProof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("FoodExpense", foodExpenseSchema);



// const pool = require("../db");


// async function createFoodExpense(data) {
//   const { item, time, amount, spentFor, proof } = data;

//   const [result] = await pool.query(
//     `INSERT INTO food_expenses
//       (item, time, amount, spentFor, proof, createdAt)
//      VALUES (?, ?, ?, ?, ?, NOW())`,
//     [item, time, amount, spentFor, proof]
//   );

//   return result.insertId;
// }


// async function getAllFoodExpenses() {
//   const [rows] = await pool.query(
//     "SELECT * FROM food_expenses ORDER BY createdAt DESC"
//   );
//   return rows;
// }


// async function getFoodExpenseById(id) {
//   const [rows] = await pool.query(
//     "SELECT * FROM food_expenses WHERE id = ?",
//     [id]
//   );
//   return rows[0];
// }


// async function deleteFoodExpense(id) {
//   const [result] = await pool.query(
//     "DELETE FROM food_expenses WHERE id = ?",
//     [id]
//   );
//   return result.affectedRows > 0;
// }

// module.exports = {
//   createFoodExpense,
//   getAllFoodExpenses,
//   getFoodExpenseById,
//   deleteFoodExpense,
// };


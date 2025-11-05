const mongoose = require('mongoose');

const accommodationSchema = new mongoose.Schema({
  hotelName: String,
  location: String,
  checkIn: String,
  checkOut: String,
  amount: Number,
  spentFor: [{ type: String }],
  billProof: String,       
  onlineProof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('AccommodationExpense', accommodationSchema);


// const pool = require("../db");


// async function createAccommodation(data) {
//   const {
//     hotelName,
//     location,
//     checkIn,
//     checkOut,
//     amount,
//     spentFor,
//     proof,
//   } = data;

//   const [result] = await pool.query(
//     `INSERT INTO accommodation_expenses 
//       (hotelName, location, checkIn, checkOut, amount, spentFor, proof, createdAt)
//      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
//     [hotelName, location, checkIn, checkOut, amount, spentFor, proof]
//   );

//   return result.insertId;
// }


// async function getAllAccommodations() {
//   const [rows] = await pool.query("SELECT * FROM accommodation_expenses ORDER BY createdAt DESC");
//   return rows;
// }


// async function getAccommodationById(id) {
//   const [rows] = await pool.query("SELECT * FROM accommodation_expenses WHERE id = ?", [id]);
//   return rows[0];
// }


// async function deleteAccommodation(id) {
//   const [result] = await pool.query("DELETE FROM accommodation_expenses WHERE id = ?", [id]);
//   return result.affectedRows > 0;
// }

// module.exports = {
//   createAccommodation,
//   getAllAccommodations,
//   getAccommodationById,
//   deleteAccommodation,
// };

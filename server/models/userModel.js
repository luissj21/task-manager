const pool = require("../config/db");

// Busca un usuario por su email
// Retorna el usuario encontrado o undefined si no existe
async function findUserByEmail(email) {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  return rows[0];
}

// Crea un usuario nuevo y retorna el id generado por MySQL
async function createUser(name, email, hashedPassword) {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
  );
  return result.insertId;
}

module.exports = { findUserByEmail, createUser };

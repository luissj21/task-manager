const pool = require("../config/db");

// Obtener todas las tareas de un usuario
// Solo trae las tareas del usuario autenticado — nunca las de otros
async function getTasksByUser(userId) {
  const [rows] = await pool.query(
    `SELECT * FROM tasks 
     WHERE user_id = ? 
     ORDER BY created_at DESC`,
    [userId],
  );
  return rows;
}

// Obtener una sola tarea por su id
async function getTaskById(taskId) {
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [taskId]);
  return rows[0];
}

// Crear una tarea nueva
async function createTask(userId, title, description, due_date) {
  const [result] = await pool.query(
    `INSERT INTO tasks (user_id, title, description, due_date) 
     VALUES (?, ?, ?, ?)`,
    [userId, title, description, due_date],
  );
  return result.insertId;
}

// Actualizar una tarea existente
async function updateTask(taskId, title, description, status, due_date) {
  const [result] = await pool.query(
    `UPDATE tasks 
     SET title = ?, description = ?, status = ?, due_date = ?
     WHERE id = ?`,
    [title, description, status, due_date, taskId],
  );
  // affectedRows indica cuántas filas fueron modificadas
  // Si es 0, significa que el id no existía
  return result.affectedRows;
}

// Eliminar una tarea
async function deleteTask(taskId) {
  const [result] = await pool.query("DELETE FROM tasks WHERE id = ?", [taskId]);
  return result.affectedRows;
}

module.exports = {
  getTasksByUser,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};

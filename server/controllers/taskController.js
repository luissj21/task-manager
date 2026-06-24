const {
  getTasksByUser,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../models/taskModel");

// ─── GET /api/tasks ──────────────────────────────────────────
// Obtener todas las tareas del usuario autenticado
async function getTasks(req, res) {
  try {
    // req.user viene del middleware verifyToken
    // Contiene el payload del JWT: { id, name }
    const tasks = await getTasksByUser(req.user.id);
    res.json(tasks);
  } catch (error) {
    console.error("Error en getTasks:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

// ─── POST /api/tasks ─────────────────────────────────────────
// Crear una tarea nueva
async function createTaskHandler(req, res) {
  const { title, description, due_date } = req.body;

  if (!title) {
    return res.status(400).json({ message: "El título es obligatorio" });
  }

  try {
    const newTaskId = await createTask(
      req.user.id, // el dueño es el usuario autenticado
      title,
      description || null, // si no viene, guardamos null
      due_date || null,
    );

    // Buscamos la tarea recién creada para devolverla completa
    const newTask = await getTaskById(newTaskId);
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error en createTask:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

// ─── PUT /api/tasks/:id ──────────────────────────────────────
// Actualizar una tarea existente
async function updateTaskHandler(req, res) {
  const taskId = req.params.id;
  const { title, description, status, due_date } = req.body;

  if (!title) {
    return res.status(400).json({ message: "El título es obligatorio" });
  }

  try {
    // Verificar que la tarea exista
    const task = await getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    // Verificar que la tarea pertenece al usuario autenticado
    // Sin esta verificación, un usuario podría editar tareas de otro
    if (task.user_id !== req.user.id) {
      return res
        .status(403)
        .json({ message: "No tienes permiso para editar esta tarea" });
    }

    await updateTask(taskId, title, description, status, due_date);

    // Devolvemos la tarea actualizada
    const updatedTask = await getTaskById(taskId);
    res.json(updatedTask);
  } catch (error) {
    console.error("Error en updateTask:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

// ─── DELETE /api/tasks/:id ───────────────────────────────────
// Eliminar una tarea
async function deleteTaskHandler(req, res) {
  const taskId = req.params.id;

  try {
    const task = await getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    // Misma verificación de propiedad que en el update
    if (task.user_id !== req.user.id) {
      return res
        .status(403)
        .json({ message: "No tienes permiso para eliminar esta tarea" });
    }

    await deleteTask(taskId);
    res.json({ message: "Tarea eliminada correctamente" });
  } catch (error) {
    console.error("Error en deleteTask:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

module.exports = {
  getTasks,
  createTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
};

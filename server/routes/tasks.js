const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const {
  getTasks,
  createTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
} = require("../controllers/taskController");

// Todas las rutas de tareas están protegidas con verifyToken
// El middleware se ejecuta ANTES del controlador en cada ruta
router.get("/", verifyToken, getTasks);
router.post("/", verifyToken, createTaskHandler);
router.put("/:id", verifyToken, updateTaskHandler);
router.delete("/:id", verifyToken, deleteTaskHandler);

module.exports = router;

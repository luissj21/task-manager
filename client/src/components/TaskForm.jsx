import { useState, useEffect } from "react";

// taskToEdit es opcional — si viene, estamos editando; si no, estamos creando
function TaskForm({ onSubmit, taskToEdit, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  // useEffect: ejecuta código cuando algo específico cambia
  // Aquí: cada vez que taskToEdit cambia, llenamos el formulario con sus datos
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || "");
      // La fecha de MySQL viene como "2025-12-31T06:00:00.000Z"
      // pero el input type="date" necesita solo "2025-12-31"
      setDueDate(taskToEdit.due_date ? taskToEdit.due_date.split("T")[0] : "");
    } else {
      // Si taskToEdit es null (cancelamos edición o terminamos de crear),
      // limpiamos el formulario
      setTitle("");
      setDescription("");
      setDueDate("");
    }
  }, [taskToEdit]); // 👈 esta es la "dependencia": solo se re-ejecuta si taskToEdit cambia

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return; // no permitir títulos vacíos o solo espacios

    // Empaquetamos los datos y los enviamos al padre
    onSubmit({ title, description, due_date: dueDate || null });

    // Limpiamos el formulario después de enviar
    setTitle("");
    setDescription("");
    setDueDate("");
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>{taskToEdit ? "Editar tarea" : "Nueva tarea"}</h3>

      <input
        type="text"
        placeholder="Título de la tarea"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Descripción (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <div className="task-form-actions">
        <button type="submit">
          {taskToEdit ? "Guardar cambios" : "Agregar tarea"}
        </button>

        {/* Solo mostramos "Cancelar" si estamos editando */}
        {taskToEdit && (
          <button type="button" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;

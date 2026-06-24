function TaskCard({ task, onDelete, onToggleStatus, onEdit }) {
  // Función auxiliar para mostrar la fecha en formato legible
  function formatDate(dateString) {
    if (!dateString) return "Sin fecha";
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  // Función auxiliar que devuelve la clase CSS según el status
  // Esto evita escribir if/else repetidos en el JSX
  function getStatusClass() {
    if (task.status === "done") return "status-done";
    if (task.status === "in_progress") return "status-progress";
    return "status-pending";
  }

  return (
    <div className={`task-card ${getStatusClass()}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className="task-badge">{task.status}</span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <p className="task-date">📅 {formatDate(task.due_date)}</p>

      <div className="task-actions">
        {/* Botón para alternar entre pending/in_progress/done */}
        <button onClick={() => onToggleStatus(task)}>Cambiar estado</button>
        <button onClick={() => onEdit(task)}>Editar</button>
        <button onClick={() => onDelete(task.id)} className="btn-danger">
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default TaskCard;

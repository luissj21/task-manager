import TaskCard from "./TaskCard";

function TaskList({ tasks, onDelete, onToggleStatus, onEdit }) {
  // Manejo del caso "sin tareas" — importante para la experiencia de usuario
  if (tasks.length === 0) {
    return (
      <p className="empty-state">No tienes tareas todavía. ¡Crea la primera!</p>
    );
  }

  return (
    <div className="task-list">
      {/* .map() transforma cada tarea del array en un componente TaskCard */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TaskList;

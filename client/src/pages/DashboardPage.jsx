import { useState, useEffect } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function DashboardPage() {
  // El estado central: la lista de tareas
  const [tasks, setTasks] = useState([]);
  // Estado de carga — para mostrar feedback mientras esperamos al backend
  const [loading, setLoading] = useState(true);
  // Guarda la tarea que se está editando actualmente (o null si no hay ninguna)
  const [taskToEdit, setTaskToEdit] = useState(null);
  // 'all' | 'pending' | 'in_progress' | 'done'
  const [filter, setFilter] = useState("all");

  // Estado derivado — se recalcula automáticamente cada vez que
  // tasks o filter cambian, sin ningún useEffect extra
  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  // ─── Cargar las tareas al montar el componente ───────────────
  useEffect(() => {
    fetchTasks();
  }, []); // array vacío = se ejecuta solo una vez, cuando el componente aparece

  async function fetchTasks() {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error al cargar tareas:", error);
    } finally {
      setLoading(false);
    }
  }

  // ─── Crear o editar una tarea ─────────────────────────────────
  async function handleSubmitTask(taskData) {
    try {
      if (taskToEdit) {
        // Estamos editando: PUT a /tasks/:id
        const response = await api.put(`/tasks/${taskToEdit.id}`, {
          ...taskData,
          status: taskToEdit.status, // mantenemos el status actual al editar
        });

        // Actualizamos solo esa tarea dentro del array de estado
        // .map() recorre el array y reemplaza únicamente la tarea que coincide
        setTasks(
          tasks.map((t) => (t.id === taskToEdit.id ? response.data : t)),
        );
        setTaskToEdit(null); // salimos del modo edición
      } else {
        // Estamos creando: POST a /tasks
        const response = await api.post("/tasks", taskData);

        // Agregamos la nueva tarea al principio del array
        // El operador spread (...) copia el array existente
        setTasks([response.data, ...tasks]);
      }
    } catch (error) {
      console.error("Error al guardar tarea:", error);
      alert("No se pudo guardar la tarea");
    }
  }

  // ─── Eliminar una tarea ────────────────────────────────────────
  async function handleDeleteTask(taskId) {
    // Confirmación antes de eliminar — buena práctica de UX
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar esta tarea?",
    );
    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${taskId}`);

      // Quitamos la tarea del estado local con .filter()
      // .filter() crea un nuevo array con todos los elementos EXCEPTO el que coincide
      setTasks(tasks.filter((t) => t.id !== taskId));
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
      alert("No se pudo eliminar la tarea");
    }
  }

  // ─── Cambiar el status de una tarea (pending → in_progress → done) ─
  async function handleToggleStatus(task) {
    const nextStatus = {
      pending: "in_progress",
      in_progress: "done",
      done: "pending",
    }[task.status];

    try {
      const response = await api.put(`/tasks/${task.id}`, {
        title: task.title,
        description: task.description,
        // Si hay fecha, tomamos solo los primeros 10 caracteres: "2026-07-20"
        due_date: task.due_date ? task.due_date.split("T")[0] : null,
        status: nextStatus,
      });

      setTasks(tasks.map((t) => (t.id === task.id ? response.data : t)));
    } catch (error) {
      console.error("Error al cambiar estado:", error);
    }
  }

  // Contamos las tareas por estado para mostrar en los botones
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <TaskForm
          onSubmit={handleSubmitTask}
          taskToEdit={taskToEdit}
          onCancelEdit={() => setTaskToEdit(null)}
        />

        {/* ── Filtros ─────────────────────────────────────── */}
        <div className="filter-bar">
          {[
            { value: "all", label: "Todas" },
            { value: "pending", label: "Pendientes" },
            { value: "in_progress", label: "En progreso" },
            { value: "done", label: "Completadas" },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={filter === value ? "filter-btn active" : "filter-btn"}
            >
              {label}
              <span className="filter-count">{counts[value]}</span>
            </button>
          ))}
        </div>

        {/* Renderizado condicional: mostramos un mensaje mientras carga */}
        {loading ? (
          <p>Cargando tareas...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onDelete={handleDeleteTask}
            onToggleStatus={handleToggleStatus}
            onEdit={setTaskToEdit}
          />
        )}
      </div>
    </div>
  );
}

export default DashboardPage;

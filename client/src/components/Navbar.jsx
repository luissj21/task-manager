import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout(); // limpia el contexto y localStorage
    navigate("/login"); // redirige
  }

  return (
    <nav className="navbar">
      <h2>Administrador de Tareas</h2>
      <div className="navbar-user">
        <span>Hola, {user?.name}</span>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </nav>
  );
}

export default Navbar;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function RegisterPage() {
  // Un estado por cada campo del formulario
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Estado para mostrar errores del backend al usuario
  const [error, setError] = useState("");
  // Estado para desactivar el botón mientras se envía (evita doble click)
  const [loading, setLoading] = useState(false);

  // navigate nos permite cambiar de página mediante código,
  // a diferencia de <Link> que es para que el usuario haga clic
  const navigate = useNavigate();

  async function handleSubmit(e) {
    // Por defecto, un <form> recarga la página al enviarse.
    // preventDefault() detiene ese comportamiento — queremos
    // manejar el envío nosotros mismos con JavaScript
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", { name, email, password });
      // Si el registro fue exitoso, lo enviamos a login
      navigate("/login");
    } catch (err) {
      // axios lanza un error cuando el backend responde con status 4xx o 5xx
      // err.response.data es el JSON que enviamos desde Express
      const message =
        err.response?.data?.message || "Error al registrar usuario";
      setError(message);
    } finally {
      // finally se ejecuta siempre, haya éxito o error
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Crear cuenta</h2>

        {/* Solo mostramos el div de error si hay un mensaje */}
        {error && <p className="error-message">{error}</p>}

        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creando cuenta..." : "Crear cuenta"}
        </button>

        <p>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;

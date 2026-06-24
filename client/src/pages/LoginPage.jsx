import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  // Extraemos la función login que definimos en AuthContext
  const { login } = useAuth();

  // useLocation nos da acceso a la URL actual
  const location = useLocation();
  const sessionExpired = new URLSearchParams(location.search).get("expired");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });

      // response.data es el JSON completo: { message, token, user }
      const { token, user } = response.data;

      // Guardamos la sesión en el contexto (y en localStorage, como vimos)
      login(user, token);

      // Redirigimos al dashboard
      navigate("/dashboard");
    } catch (err) {
      const message = err.response?.data?.message || "Error al iniciar sesión";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Iniciar sesión</h2>

        {/* Aviso de sesión expirada — solo aparece si viene ?expired=true */}
        {sessionExpired && (
          <p className="warning-message">
            Tu sesión expiró. Por favor inicia sesión de nuevo.
          </p>
        )}

        {error && <p className="error-message">{error}</p>}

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
          {loading ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>

        <p>
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;

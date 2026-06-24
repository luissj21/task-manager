import { createContext, useContext, useState } from "react";

// 1. Crear el contexto — es como crear el "canal" de comunicación
const AuthContext = createContext();

// 2. El Provider — el componente que "provee" los datos a sus hijos
export function AuthProvider({ children }) {
  // Intentamos cargar el usuario desde localStorage al iniciar
  // Así si el usuario recarga la página, no pierde su sesión
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // Función que se llama después de un login exitoso
  function login(userData, token) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }

  // Función que se llama al cerrar sesión
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    // Ponemos a disposición de todos los hijos: user, login y logout
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Hook personalizado para usar el contexto fácilmente
// En lugar de escribir useContext(AuthContext) cada vez,
// escribimos useAuth() — más limpio y legible
export function useAuth() {
  return useContext(AuthContext);
}

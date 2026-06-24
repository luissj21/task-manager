import axios from "axios";

// Creamos una instancia de axios con configuración base
// Así no tenemos que escribir la URL completa en cada petición
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// INTERCEPTOR DE PETICIONES
// Se ejecuta automáticamente antes de cada petición que hagas con esta instancia
api.interceptors.request.use((config) => {
  // Buscamos el token guardado en localStorage
  const token = localStorage.getItem("token");

  // Si existe, lo agregamos al header Authorization automáticamente
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Interceptor de RESPUESTAS — maneja errores globalmente
api.interceptors.response.use(
  // Si la respuesta es exitosa, la deja pasar sin cambios
  (response) => response,

  // Si hay un error en cualquier respuesta de la app...
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido — limpiamos la sesión
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // Redirigimos al login con un mensaje en la URL
      window.location.href = "/login?expired=true";
    }
    // Rechazamos la promesa para que el catch local también lo reciba
    return Promise.reject(error);
  },
);

export default api;

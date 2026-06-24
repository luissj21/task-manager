// Importamos el paquete mysql2 en su versión con Promesas
const mysql = require("mysql2/promise");

// Cargamos las variables de entorno (por si acaso no se cargaron antes)
require("dotenv").config();

// Creamos el pool de conexiones
const pool = mysql.createPool({
  host: process.env.DB_HOST, // dónde vive MySQL (localhost)
  user: process.env.DB_USER, // usuario de MySQL
  password: process.env.DB_PASSWORD, // contraseña de MySQL
  database: process.env.DB_NAME, // nombre de la base de datos
  waitForConnections: true, // si todas las conexiones están ocupadas, espera
  connectionLimit: 10, // máximo 10 conexiones simultáneas
  queueLimit: 0, // sin límite en la cola de espera
});

module.exports = pool;

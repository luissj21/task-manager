const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/auth"); // 👈 nuevo
const taskRoutes = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas — el prefijo '/api/auth' se agrega aquí
// Así router.post('/register') queda disponible en /api/auth/register
app.use("/api/auth", authRoutes); // 👈 nuevo
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Servidor funcionando correctamente" });
});

async function startServer() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Conectado a MySQL correctamente");
    connection.release();

    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error conectando a MySQL:", error.message);
    process.exit(1);
  }
}

startServer();

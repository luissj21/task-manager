const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findUserByEmail, createUser } = require("../models/userModel");

// ─── REGISTRO ────────────────────────────────────────────────
async function register(req, res) {
  // 1. Extraer los datos que envió el cliente
  const { name, email, password } = req.body;

  // 2. Validar que vengan todos los campos
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Todos los campos son obligatorios" });
  }

  // 3. Validar longitud mínima del password
  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "La contraseña debe tener al menos 6 caracteres" });
  }

  try {
    // 4. Verificar que el email no esté registrado
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "Este email ya está registrado" });
    }

    // 5. Encriptar la contraseña
    // El número 10 es el "salt rounds" — cuántas veces procesa el hash
    // Más alto = más seguro pero más lento. 10 es el estándar recomendado
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Guardar el usuario en la base de datos
    const newUserId = await createUser(name, email, hashedPassword);

    // 7. Responder con éxito
    res.status(201).json({
      message: "Usuario registrado correctamente",
      userId: newUserId,
    });
  } catch (error) {
    console.error("Error en register:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

// ─── LOGIN ───────────────────────────────────────────────────
async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email y contraseña son obligatorios" });
  }

  try {
    // 1. Buscar el usuario por email
    const user = await findUserByEmail(email);

    // 2. Si no existe, rechazar
    // Nota: el mensaje es genérico a propósito — no queremos revelar
    // si el email existe o no (seguridad)
    if (!user) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // 3. Comparar el password ingresado con el hash guardado
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // 4. Generar el token JWT
    const token = jwt.sign(
      { id: user.id, name: user.name }, // payload: datos dentro del token
      process.env.JWT_SECRET, // clave secreta para firmarlo
      { expiresIn: "24h" }, // el token expira en 24 horas
    );

    // 5. Responder con el token y datos básicos del usuario
    res.json({
      message: "Login exitoso",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
}

module.exports = { register, login };

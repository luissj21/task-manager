const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  // El token viene en el header "Authorization" con el formato:
  // "Bearer eyJhbGciOiJIUzI1NiJ9..."
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  // Si no hay token, rechazar la petición
  if (!token) {
    return res
      .status(401)
      .json({ message: "Acceso denegado. Token requerido" });
  }

  try {
    // Verificar que el token sea válido y no haya expirado
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar los datos del usuario en req para usarlos en el controlador
    req.user = decoded;

    // Llamar a next() significa "todo bien, continúa al siguiente paso"
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}

module.exports = verifyToken;

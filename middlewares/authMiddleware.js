// middlewares/authMiddleware.js
const jwt = require("jsonwebtoken");

const verificarRol = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
      const token = req.header("Authorization")?.replace("Bearer ", "");

      if (!token) {
        return res.status(401).json({ mensaje: "No se proporcionó token" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Guardamos el usuario en la request para usarlo después si queremos
      req.user = decoded;

      // Validamos si el rol está permitido
      if (!rolesPermitidos.includes(decoded.rol)) {
        return res
          .status(403)
          .json({ mensaje: "No tienes permisos para realizar esta acción" });
      }

      next();
    } catch (error) {
      return res.status(401).json({ mensaje: "Token inválido o expirado" });
    }
  };
};

module.exports = verificarRol;

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuarios");

const router = express.Router();

// Registro
router.post("/register", async (req, res) => {
  try {
    const { username, nombrecompleto, password, rol} = req.body;

    // ¿Ya existe?
    const existe = await Usuario.findOne({ username });
    if (existe) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Guardar en DB
    const nuevoUsuario = new Usuario({ username, nombrecompleto, password: hashedPassword, rol});
    await nuevoUsuario.save();

    res.status(201).json({ message: "Usuario registrado correctamente" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Usuario.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // Comparar contraseñas
    const esValido = await bcrypt.compare(password, user.password);
    if (!esValido) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    // Generar token
    const token = jwt.sign({ username }, "secret", { expiresIn: "5m" });
    res.json({ message: "Login correcto", token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

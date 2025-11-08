// rutas de usuarios
const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// ========================
// Endpoints
// ========================

// Crear escritura con carga de PDFs
router.post('/', usuarioController.crearUsuario);

// Listar escrituras
router.get('/', usuarioController.obtenerUsuarios);

// Eliminar escritura por ID
router.delete('/:id', usuarioController.eliminarUsers);

module.exports = router;
//Rutas para producto
const express = require('express');
const router = express.Router();
const datosSolicitanteController = require('../controllers/datosSolicitanteController');

// api/productos
router.post('/', datosSolicitanteController.crearSolicitante);
router.get('/', datosSolicitanteController.ObtenerTodosLosSolicitantes);

/*router.get('/:id', ingresosController.obtenerIngresoPorId);
/*router.delete('/:id', ingresosController.eliminarIngreso);*/


module.exports = router;